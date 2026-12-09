---
description: 将 Last.fm 传感器集成到 Home Assistant 的说明。
ha_release: '0.20'
ha_domain: lastfm
---

**Last.fm** {% term integration "integration 集成" %} 让你可以监控 [Last.fm](https://www.last.fm/) 用户的收听活动。它会为你添加的每个用户创建一个传感器，显示他们当前是否正在 scrobbling 以及正在收听什么。

## 前提条件

- 一个 [Last.fm](https://www.last.fm/) 账户。
- 一个 Last.fm API 密钥。你可以在 Last.fm 网站上注册一个 [API 账户](https://www.last.fm/api/account/create) 来创建。该页面上显示的 API secret 仅在需要读取 Last.fm 隐私设置中隐藏的收听信息时才需要。

{% include integrations/config_flow.md %}

{% configuration_basic %}
API key:
  description: "来自你的 Last.fm API 账户的 API 密钥。"
API secret:
  description: "可选。你的 Last.fm API 账户的 API secret。用于读取 Last.fm 隐私设置中隐藏的收听信息。"
Last.fm username:
  description: "你的 Last.fm 用户名。这是该集成的主用户，并用于在下一步中查找你的好友列表。"
{% endconfiguration_basic %}

输入 API 密钥和 Last.fm 用户名后，系统会要求你选择要跟踪的其他 Last.fm 用户。为方便起见，会显示你的好友列表，但你也可以手动输入任何 Last.fm 用户名。

如果你提供了 API secret，下一步会要求你使用 Last.fm 账户授权 Home Assistant。打开显示的链接，在 Last.fm 上选择 **Authorize**，一旦检测到授权完成，设置将自动继续。

{% note %}
Last.fm 只与授权该集成的账户共享隐藏的收听数据。如果你在 [Last.fm 隐私设置](https://www.last.fm/settings/privacy) 中隐藏了最近的收听信息，请使用你想跟踪的同一账户进行授权。否则，传感器状态（当前播放曲目）和 `last_played` 属性将不可用。
{% endnote %}

## 配置选项

要在设置完成后添加或移除被跟踪的用户，请前往 {% my integrations title="**Settings** > **Devices & services**" %}，选择 **Last.fm** 集成，然后选择 **Configure**。

{% configuration_basic %}
Last.fm usernames:
  description: "要跟踪的 Last.fm 用户。你可以从好友列表中选择，或手动输入用户名。"
{% endconfiguration_basic %}

## 重新配置

要为现有的 Last.fm 集成启用身份验证，或更改 API 密钥或 secret：

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %} 并选择 **Last.fm**。
2. 选择条目旁边的三个点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **Reconfigure**。
3. 输入 **API key**，打开 **Enable authenticated access**，并输入 **API secret**。将 secret 留空以保留现有的 secret。如果你更改了 API 密钥，则必须输入匹配的 secret。
4. 在收到提示时，在 Last.fm 上授权 Home Assistant。

关闭 **Enable authenticated access** 将删除已保存的凭据，隐藏的收听信息将不再可读。

## 支持的功能

### 传感器

该集成为每个被跟踪的 Last.fm 用户创建一个传感器。

- **状态**：当前播放的曲目，格式为“Artist - Title”。当用户没有在收听时，状态为“Not Scrobbling”。
- **实体图片**：用户的 Last.fm 头像。

每个传感器还提供以下属性：

- **`last_played`**：用户最后一次 scrobble 的曲目，格式为“Artist - Title”。
- **`play_count`**：用户在 Last.fm 上 scrobble 的曲目总数。
- **`top_played`**：用户播放次数最多的曲目，格式为“Artist - Title”。

## 数据更新

该集成每 30 秒向 Last.fm {% term polling "polling 轮询" %} 一次以获取更新的收听数据。

## 故障排除

{% details "Home Assistant 要求你重新授权 Last.fm" %}

### 症状：“你的 Last.fm 账户需要重新授权”

Last.fm 集成显示在 **Attention required** 下方。

#### 描述

Last.fm 拒绝了已保存的授权，例如，因为访问权限已被撤销。

#### 解决方法

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %}。
2. 在 **Attention required** 下方，在 **Last.fm** 卡片上选择 **Reconfigure**。
3. 选择 **Submit**，并在 Last.fm 上授权 Home Assistant。请使用你作为 **Last.fm username** 输入的账户。

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
