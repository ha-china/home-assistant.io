---
title: "发布"
action: mastodon.post
domain: mastodon
response: optional
description: "在您的 Mastodon 账户上发布一条状态。"
related_actions:
  - mastodon.get_account
  - mastodon.update_profile
  - mastodon.mute_account
  - mastodon.unmute_account
---

**Mastodon: Post** 动作会向您的 Mastodon 账户发布一条状态。

当您希望 Home Assistant 自动分享某些内容时，这非常实用，例如每天早上发布本地气象站的数据，或在太阳能电池板达到发电里程碑时发布公告。您可以附加媒体、添加内容警告，并控制谁可以看到这条帖子。

{% include actions/ui_header.md %}

要从自动化或脚本中发布状态：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Mastodon: Post**。
6. 选择要发布到的 **Mastodon account**，并输入 **Status**。根据需要设置任何可选字段。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Mastodon account:
  description: 要发布到的 Mastodon 账户。
  required: true
Status:
  description: 要发布的状态文本。
  required: true
Visibility:
  description: "帖子的可见性：public（公开）、unlisted（不公开列出）、private（仅关注者）或 direct（私信）。如果省略，将使用您账户的默认可见性。"
  required: false
Who can quote:
  description: "谁可以引用此帖子：public（公开）、followers（关注者）或 nobody（无人）。如果可见性为 private 或 direct，则忽略此项。"
  required: false
Idempotency key:
  description: 此帖子的唯一键。在长达一小时内，您的 Mastodon 实例会忽略使用相同键的后续发布，从而防止重复。
  required: false
Content warning:
  description: 在状态文本之前显示的警告文本。如果省略，则不显示警告。
  required: false
Language:
  description: 帖子的语言。如果省略，将使用您的 Mastodon 账户偏好设置。
  required: false
Media:
  description: 要附加到帖子的媒体。最多 4 张图片、视频，或 1 个音频文件。
  required: false
Media warning:
  description: 将附加的媒体标记为敏感内容。
  required: false
In reply to:
  description: 要回复的状态的 ID。设置此项会使新帖子成为回复，让您可以创建或延续一个话题串。
  required: false
Quote:
  description: 要在此帖子中引用的状态的 ID。
  required: false
{% endoptions_ui %}

### 媒体选项

媒体附件在 **Media** 字段中配置。每一项支持：

{% options_ui %}
Media source:
  description: 要附加到帖子的媒体，例如图片、视频或音频。如果选择了摄像头源，则在发送帖子时会捕获摄像头当前画面的快照。
  required: true
Alt text:
  description: 描述所附加媒体的替代文本，供盲人或视障人士使用。提供替代文本可以提升无障碍性，某些 Mastodon 实例可能会要求提供。
  required: false
Horizontal focus:
  description: 预览或裁剪图片时使用的水平焦点。最左侧使用 -1.0，中心使用 0.0，最右侧使用 1.0。
  required: false
Vertical focus:
  description: 预览或裁剪图片时使用的垂直焦点。顶部使用 -1.0，中心使用 0.0，底部使用 1.0。
  required: false
Thumbnail:
  description: 音频附件的自定义缩略图。如果选择了摄像头源，则在发送帖子时会捕获摄像头当前画面的快照。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `mastodon.post`。一个基本示例如下：

{% example %}
action: |
  action: mastodon.post
  data:
    config_entry_id: 6b4be47a1fa7c3764f14cf756dc9899d
    status: "A toot from Home Assistant"
{% endexample %}

要查找 `config_entry_id`，请前往 {% my tools_actions title="**Settings** > **Tools** > **Actions**" %}，选择此动作，选择您的 Mastodon 账户，然后切换到 YAML 模式。

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: >
    要使用的 Mastodon 配置条目的 ID。
  required: true
  type: string
status:
  description: >
    要发布的状态文本。
  required: true
  type: string
visibility:
  description: >
    帖子的可见性：public（公开）、unlisted（不公开列出）、private（仅关注者）或
    direct（私信）。如果省略，将使用您账户的默认可见性。
  required: false
  type: string
quote_approval_policy:
  description: >
    谁可以引用此帖子：public（公开）、followers（关注者）或 nobody（无人）。如果
    可见性为 private 或 direct，则忽略此项。
  required: false
  type: string
idempotency_key:
  description: >
    此帖子的唯一键。在长达一小时内，您的 Mastodon 实例会忽略使用相同键的后续发布，
    从而防止重复。
  required: false
  type: string
content_warning:
  description: >
    在状态文本之前显示的警告文本。如果省略，则不显示警告。
  required: false
  type: string
language:
  description: >
    帖子的语言。如果省略，将使用您的 Mastodon 账户偏好设置。
  required: false
  type: string
media:
  description: >
    要附加到帖子的媒体。最多 4 张图片、视频，或 1 个音频文件。
  required: false
  type: list
media_warning:
  description: >
    将附加的媒体标记为敏感内容。
  required: false
  type: boolean
  default: false
in_reply_to:
  description: >
    要回复的状态的 ID。设置此项会使新帖子成为回复，让您可以创建或延续一个话题串。
  required: false
  type: string
quoted_status:
  description: >
    要在此帖子中引用的状态的 ID。
  required: false
  type: string
{% endoptions_yaml %}

{% note %}
Mastodon 会将幂等键保留长达一小时。确切的时间范围由您的 Mastodon 实例控制，而不是 Home Assistant。如果您未设置幂等键，帖子将在没有任何重复检查的情况下发布。
{% endnote %}

### YAML 中的媒体选项

媒体附件在 `media` 字段中配置。每一项支持：

{% options_yaml %}
media_source:
  description: >
    要附加到帖子的媒体，例如图片、视频或音频。如果选择了摄像头源，则在发送帖子时会捕获摄像头当前画面的快照。
  required: true
  type: map
media_description:
  description: >
    描述所附加媒体的替代文本，供盲人或视障人士使用。提供替代文本可以提升无障碍性，某些 Mastodon 实例可能会要求提供。
  required: false
  type: string
focus_x:
  description: >
    预览或裁剪图片时使用的水平焦点。最左侧使用 -1.0，中心使用 0.0，最右侧使用 1.0。
  required: false
  type: float
focus_y:
  description: >
    预览或裁剪图片时使用的垂直焦点。顶部使用 -1.0，中心使用 0.0，底部使用 1.0。
  required: false
  type: float
thumbnail:
  description: >
    音频附件的自定义缩略图。如果选择了摄像头源，则在发送帖子时会捕获摄像头当前画面的快照。
  required: false
  type: map
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 发布一条私密状态

这会发布一条只有您的关注者可以看到的状态，因为可见性设置为 `private`。

{% details "YAML example for a private post" %}

{% example %}
action: |
  action: mastodon.post
  data:
    config_entry_id: 6b4be47a1fa7c3764f14cf756dc9899d
    status: "A private toot from Home Assistant"
    visibility: private
{% endexample %}

{% enddetails %}

### 发布带媒体、描述和内容警告的帖子

这会发布一条带有附加图片、媒体描述、内容警告的状态，并将可见性设置为 `unlisted`，使其不会出现在公开时间线中。

{% details "YAML example for a media post with a content warning" %}

{% example %}
action: |
  action: mastodon.post
  data:
    config_entry_id: 6b4be47a1fa7c3764f14cf756dc9899d
    status: "A media toot from Home Assistant"
    visibility: unlisted
    media:
    - media_source:
        media_content_id: media-source://media_source/local/funny_meme.png
        media_content_type: image/png
      media_description: A funny meme
    content_warning: "This might not be funny enough"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
