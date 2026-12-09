---
description: 将 GitHub 集成接入 Home Assistant 的说明。
ha_release: 0.88
ha_domain: github
---

**GitHub** {% term integration %} 集成允许您监控您喜爱的 [GitHub](https://github.com/) 公共仓库。

{% include integrations/config_flow.md %}

当您设置此集成时，首先会引导您允许该集成代表您使用 [GitHub API](https://docs.github.com/en/rest)。如果您还没有 [GitHub](https://github.com/) 账户，系统会在集成配置过程中提示您创建一个。

在您授权该集成后，您可以选择要监控的仓库，列表中包含您在 GitHub 上使用自己的账户创建和[加星标](https://github.com/stars)的仓库。

该集成通过订阅仓库上的事件来为实体提供类似推送的体验，这意味着当创建了新的 issue、有人提交了包含修复的 pull request，或者您期待已久的新版本刚刚发布时，此集成都会帮助您在事件发生的第一时间获取信息。

## 移除授权

在 {% my integrations title="**Settings** > **Devices & services**" %} 中移除该集成后，您需要手动撤销 OAuth 应用的授权。

1. 前往您的 [Authorized OAuth Apps](https://github.com/settings/applications)
2. 找到 "Home Assistant GitHub Integration" 应用
3. 点击名称右侧的 3 个点（`...`）
4. 选择 "Revoke"

## 动作

当您配置一个仓库以供此集成跟踪时，它将在设备面板中表示为一个服务，与该仓库相关的所有实体都会嵌套在该设备之下。该设备还提供指向 GitHub 上该仓库的链接，以及下载该服务[诊断信息](/home-assistant/integrations/diagnostics)的选项。

<picture>
  <source srcset="/home-assistant/images/integrations/github/service_dark.png" media="(prefers-color-scheme: dark)">
  <img src="/home-assistant/images/integrations/github/service_light.png">
  <p>
</picture>

## 提供的实体

### 最新提交（Latest commit）

此传感器以默认分支中最新提交的消息作为状态。

该传感器为最新提交提供以下附加属性：

- `sha`：该提交的 SHA
- `url`：一个 URL，可在 GitHub 上向您显示该提交

### 最新讨论（Latest discussion）

此传感器以最新创建的讨论的标题作为状态。

该传感器为最新讨论提供以下附加属性：

- `number`：该讨论被分配的数字 ID
- `url`：一个 URL，可在 GitHub 上向您显示该讨论

### 最新 issue（Latest issue）

此传感器以最新创建的 issue 的标题作为状态。

该传感器为最新 issue 提供以下附加属性：

- `number`：该 issue 被分配的数字 ID
- `url`：一个 URL，可在 GitHub 上向您显示该 issue

### 最新 pull request（Latest pull request）

此传感器以最新创建的 pull request 的标题作为状态。

该传感器为最新 pull request 提供以下附加属性：

- `number`：该 pull request 被分配的数字 ID
- `url`：一个 URL，可在 GitHub 上向您显示该 pull request

### 最新发布（Latest release）

此传感器显示仓库中最新创建的发布的标题。

该传感器为最新发布提供以下附加属性：

- `tag`：该发布所对应的标签名称
- `url`：一个 URL，可在 GitHub 上向您显示该发布

### 最新标签（Latest tag）

此传感器显示仓库中最新创建的标签的标题。

该传感器为最新标签提供以下附加属性：

- `url`：一个 URL，可在 GitHub 上向您显示该标签所对应的提交

### 诊断实体

这些实体是较为简单的诊断实体，没有任何附加属性：

- **Discussions**：显示讨论的数量
- **Forks**：显示 fork 的数量
- **Issues**：显示打开的 issue 的数量
- **Latest release downloads**：显示最新发布所附带文件的下载总次数（当发布没有附带文件时不可用）
- **Merged pull requests**：显示已合并的 pull request 的数量
- **Pull requests**：显示打开的 pull request 的数量
- **Stars**：显示星标的数量
- **Watchers**：显示关注者的数量

### 用户实体

除了每个被跟踪仓库的实体之外，该集成还提供一个代表您已认证的 GitHub 用户账户的设备。该设备以您的 GitHub 账户命名。此设备包含以下传感器，默认情况下处于禁用状态：

- **Followers**：显示关注您账户的人数
- **Following**：显示您关注的账户数量
- **Public gists**：显示您账户上公开 gist 的数量
- **Public repositories**：显示您账户上公开仓库的数量

要使用其中某个传感器，请前往 {% my entities title="**Settings** > **Devices & services** > **Entities**" %} 并选择该实体。点击齿轮图标 {% icon "mdi:cog-outline" %} 并[启用它](https://www.home-assistant.io/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。

## 自动化

以下是一些小示例，展示如何使用此集成提供的实体进行自动化。

{% note %}
请记住，这些示例中使用的动作名称和实体 ID 同样只是示例，
您需要将其替换为您自己安装中实际拥有的动作和实体。
{% endnote %}

### 通知新发布

此示例使用此集成提供的 [Latest release](#latest-release) 实体，以及一个 [notify](/home-assistant/integrations/notify) 动作，

```yaml
triggers:
  - trigger: state
    entity_id: sensor.awesome_repository_latest_release
actions:
  - action: notify.notify
    data:
      title: "New github/repository release"
      message: >-
        Link to the new release:
        https://github.com/github/repository/releases/{{ trigger.to_state.state }}

```

### 通知新星标

此示例使用此集成提供的 [Stars](#diagnostic-entities) 诊断实体，以及一个 [notify](/home-assistant/integrations/notify) 动作，

```yaml
triggers:
  - trigger: state
    entity_id: sensor.awesome_repository_stars
actions:
  - action: notify.notify
    data:
      title: "New github/repository new star"
      message: >-
        github/repository was starred again!
        Total stars are now: {{ trigger.to_state.state }}
```
