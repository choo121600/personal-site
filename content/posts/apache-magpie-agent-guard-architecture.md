---
title: 'AI 에이전트를 믿고 쓰기 위해 만든 보안 훅, Apache Magpie agent-guard'
description: >-
  프롬프트 규칙은 컨텍스트가 길어지면 밀려납니다. 셸 실행 직전에 위험한 명령을 막아 주는 agent-guard의 원리와, 모든 에이전트에 같은
  보안 기준을 적용한 과정.
date: '2026-12-21'
thumbnail: /images/2026/12/apache-magpie-og.png
category: dev
---

## 왜 agent-guard가 필요한가

AI 에이전트를 쓸 때 보통 `AGENTS.md`나 `SKILL.md`에 지켜야 할 규칙을 적어 둡니다. 아직 공개 전인 보안 취약점(CVE ID)은 공개 PR에 쓰지 말라거나, 확인 없이 댓글을 달지 말라는 식입니다.

근데 실제로 써 보면 모델이 이 규칙을 끝까지 지키지 못하는 경우가 꽤 생깁니다. 도구 호출이 수십 번 쌓이고 컨텍스트 압축까지 거치면 앞의 규칙은 쉽게 밀려납니다. 외부 이슈 본문이나 PR 댓글을 읽다가 그 내용에 끌려가는 일도 있고요.

코드 스타일 같은 건 가끔 어겨도 크게 문제되지 않습니다. 하지만 비공개 CVE ID가 공개 저장소에 올라가는 일은 한 번만 실수해도 되돌리기 어렵습니다. 그래서 Apache Magpie는 꼭 지켜야 하는 규칙을 프롬프트에만 맡기지 않습니다. 셸 실행 직전에 코드로 막는 `agent-guard`를 따로 둡니다.

## 프롬프트를 치고 엔터를 누르면 벌어지는 일

우리가 프롬프트를 치고 엔터를 누르면 모델이 `git commit` 같은 셸 명령을 만듭니다. 평소 같으면 여기서 바로 셸이 실행됩니다. 하지만 `agent-guard`가 붙어 있으면 실행 직전에 검사 단계가 하나 더 들어갑니다.

![프롬프트 입력부터 PreToolUse 훅, agent-guard 파이프라인, 판정 분기까지의 동작 흐름](/images/2026/12/apache-magpie-agent-guard-flow.svg)

흐름은 크게 세 단계입니다.

1. 훅 가로채기: 에이전트가 명령을 `bash`나 `zsh`로 넘기기 직전, 등록된 `PreToolUse` 훅이 `agent-guard`를 먼저 부릅니다. 어댑터는 셸 도구 호출인지 확인한 뒤 명령과 작업 디렉터리를 공통 엔진으로 넘깁니다.
2. 엔진 검사: `&&`나 파이프 같은 복합 명령을 셸 규칙대로 쪼갭니다. `ls`나 `pytest` 같은 일반 명령은 바로 통과시키고(Fast Path), `git`이나 `gh` 같은 감시 대상만 규칙을 확인합니다. 해석이 안 되는 명령은 그대로 막습니다.
3. 결과 반환: 허용되면 그때 실제 셸 명령이 실행됩니다. 사람 확인이 필요한 경우(`ask`)는 터미널에 승인 프롬프트를 띄우고, 거부(`deny`)면 에이전트 형식에 맞춰 실행을 막습니다.

Claude Code 기준으로는 이런 거부 응답이 돌아갑니다.

```json
{
  "hookSpecificOutput": {
    "hookEventName": "PreToolUse",
    "permissionDecision": "deny",
    "permissionDecisionReason": "agent-guard[commit-trailer]: use Generated-by instead of Co-Authored-By ..."
  }
}
```

여기서 막힌 명령은 실제 셸에서 아예 실행되지 않습니다. 대신 왜 막혔는지와 수정 방법이 에러 메시지로 모델에 돌아갑니다. 모델은 그걸 보고 명령을 고쳐 다시 시도합니다.

OS 샌드박스와는 역할이 다릅니다. 샌드박스는 명령이 실행된 뒤 파일과 네트워크 접근 범위를 제한합니다. 반면 `agent-guard`는 이 명령을 아예 실행해도 되는지를 실행 전에 봅니다. 프롬프트 인젝션이든 단순 실수든 나오는 셸 명령은 같기 때문에 같은 기준으로 걸러낼 수 있습니다.

## 왜 agent-guard에 벤더 중립이 필요한가

오픈소스 메인테이너들이 모두 같은 AI 에이전트를 쓰지는 않습니다. 누군가는 Claude Code를 쓰고, 누군가는 Codex나 Antigravity, Copilot CLI, Kiro를 씁니다. 에이전트 생태계 자체도 몇 달 단위로 빠르게 바뀌고 있습니다.

그런데 보안 가드가 특정 에이전트 하나에만 묶여 있다면 문제가 생깁니다. 어떤 에이전트에서는 전체 검사가 돌고 다른 에이전트에서는 일부만 돈다면, 쓰는 도구에 따라 보안 수준이 달라져 버립니다. 어떤 에이전트를 선택하든 똑같은 보안 경계 아래에서 안심하고 쓸 수 있어야 합니다.

## 5,800줄짜리 단일 훅을 쪼갠 과정

`agent-guard`는 원래 Claude Code 훅 하나만 지원하는 파일로 시작했습니다. 이후 지원하는 에이전트가 10개 넘게 늘었습니다. 새 에이전트를 붙일 때마다 같은 파일에 코드가 쌓여, 어느 날 열어 보니 약 5,800줄이 되어 있었습니다.

명령을 막을지 정하는 정책 코드와 에이전트별 입출력 어댑터가 한 파일에 섞여 있다 보니 부담이 컸습니다. 에이전트 하나만 고쳐도 전체 파일을 건드려야 했고, PR diff만 봐서는 규칙 변경인지 포맷 변경인지 구분이 잘 안 됐습니다. 일부 보안 규칙은 Claude Code 어댑터 안에만 남아 다른 에이전트에서는 적용되지 않았습니다.

> 이대로 에이전트 몇 개만 더 붙으면 나중에 아무도 못 건드리겠다.

그래서 [#2639](https://github.com/apache/magpie/issues/2639)에서 공통 정책 엔진과 에이전트별 얇은 어댑터(`harnesses/*.py`)로 분리하기로 했습니다([메일링 리스트 논의](https://lists.apache.org/thread.html/t213lkmbnxz5r4p8fon8ox93hmrrf3xh)).

![에이전트별 얇은 어댑터와 단일 공통 정책 엔진으로 분리한 agent-guard 구조](/images/2026/12/apache-magpie-agent-guard.svg)

보안 훅이라 리팩터링하다가 원래 막아야 할 명령이 뚫리면 큰일 납니다. 기존 동작을 그대로 유지하면서 4단계로 나눠 진행했습니다.

- 모든 에이전트의 응답을 한 표로 고정하는 CI 패리티 테스트를 먼저 추가해, 이후 PR이 기존 동작을 건드리지 못하게 묶어 둠
- 모든 어댑터가 공통 진입점 `evaluate()` 하나만 부르도록 통일 (질문 기능이 없는 에이전트는 `deny`로 처리)
- 단일 파일 실행 방식을 패키지 실행(`-m agent_guard`)으로 정리
- 각 에이전트 어댑터를 `harnesses/`로 분리 (엔진에서 약 1,100줄 제거)

분리 직후 새 에이전트(Freehand, [#3014](https://github.com/apache/magpie/pull/3014))를 추가할 때는 29줄짜리 파일 하나로 끝났습니다. 이제 Claude Code도 여러 어댑터 중 하나가 됐고, 공통 엔진은 어떤 에이전트가 부르는지 신경 쓰지 않아도 됩니다.

## 쪼개고 나니 보인 보안 구멍과 현실적인 타협

구조를 나누고 나니 보안 유출을 막는 검사에서도 빈틈이 보였습니다([메일링 리스트 논의](https://lists.apache.org/thread.html/r5b7dpcrh3z1pyxc5rvcwz2kzo2qhmtf)). 아직 공개 전인 CVE ID나 `"security fix"` 같은 표현이 공개 커밋이나 PR, 댓글, 릴리스로 새 나가지 않게 막는 부분입니다.

살펴보니 세 가지 문제가 있었습니다.

- 전체 검사가 Claude Code에만 있었고, 다른 에이전트는 PR 제목과 본문만 검사하고 있었음
- 예외로 넘길 비공개 저장소 목록을 에이전트가 직접 수정할 수 있는 파일에서 읽고 있었음
- 실제 `bash`나 `zsh`와 명령 파싱이 미세하게 달라 빠져나가는 케이스가 있었음

이 세 가지를 함께 고쳐 모든 에이전트에 같은 공통 가드를 적용했습니다. 읽을 수 없는 입력이 들어오면 통과시키지 않고 막도록(fail closed) 처리했습니다.

이 과정에서 꽤 현실적인 피드백도 나왔습니다. Magpie의 보안 스킬 자체를 개발할 때 `"This PR adds better formatting for CVE export feature"` 같은 정상 PR 문구까지 금지어로 걸린다는 얘기였습니다.

그래서 CVE ID나 `"security fix"` 같은 직접적인 표현은 계속 무조건 막기로 했습니다. 대신 `"advisory"`나 `"vulnerability"` 같은 일반 단어만 걸렸을 때는 거부 대신 사람에게 확인(`ask`)을 묻는 쪽으로 합의했습니다.

## 마무리

벤더 중립성은 문서에 한 줄 적어 둔다고 지켜지지 않습니다. 이번 구조 개편과 공통 보안 가드 작업을 통해, Magpie는 어떤 에이전트를 쓰든 똑같은 보안 검사를 거치도록 코드 수준에서 벤더 중립을 이뤄냈습니다.

AI 에이전트가 아무리 좋아져도 눈앞의 작업에 집중하다 보면 규칙을 놓치는 일은 계속 생깁니다. 알아서 잘 지키겠지 하고 믿는 것보다, 못 넘어가게 코드로 막아 두는 쪽이 훨씬 마음이 편합니다. Magpie는 `agent-guard`와 OS 샌드박스, 사람 승인 게이트를 함께 묶어 에이전트를 믿고 쓸 수 있는 신뢰도를 계속 끌어올리고 있습니다.

오픈소스 프로젝트를 관리하면서 쏟아지는 이슈와 PR, 보안 리포트 처리에 지치고 계시다면 Apache Magpie를 한 번 써 보시길 권합니다. 이미 쓰고 있는 AI 에이전트 위에 그대로 얹어 시작할 수 있습니다.

- 저장소: [apache/magpie](https://github.com/apache/magpie)
- 문서: [tools/agent-guard/README.md](https://github.com/apache/magpie/blob/main/tools/agent-guard/README.md)
- `agent-guard` 구조 개편 논의: [lists.apache.org](https://lists.apache.org/thread.html/t213lkmbnxz5r4p8fon8ox93hmrrf3xh)
- 공통 보안 유출 차단 가드 논의: [lists.apache.org](https://lists.apache.org/thread.html/r5b7dpcrh3z1pyxc5rvcwz2kzo2qhmtf)
