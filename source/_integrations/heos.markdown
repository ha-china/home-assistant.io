---
description: 将 Denon HEOS 集成到 Home Assistant 的说明。
ha_release: 0.92
ha_domain: heos
---

**Denon HEOS** {% term integration %} 用于将 [HEOS](https://www.denon.com/en-gb/category/heos/) 系统连接到 Home Assistant。HEOS 是一个无线音频生态系统，允许你将音乐流式传输到来自 [Denon](https://www.denon.com/en-us/category/heos/) 和 [Marantz](https://www.marantz.com/en/world-of-marantz/heos-built-in.html) 的 HEOS Built-in 产品。

添加此集成以自动化支持 HEOS 的产品的播放和分组配置。例如，当场景被激活时，设置音量并在你的功放上播放特定的播放列表。

## 支持的功能

- 为每个支持 HEOS 的产品（包括音箱、功放和接收机（Denon 和 Marantz））提供[媒体播放器](/home-assistant/integrations/media_player) {% term entities %}
- 查看当前正在播放的媒体
- 控制播放模式（例如播放/暂停）、音量、静音和随机播放
- 播放 HEOS 收藏夹、播放列表、快速选择和 URL
- 将音源设置为物理输入（例如 `AUX1`）
- 浏览 HEOS 音乐服务（例如 **Tidal**）和音源（例如 **收藏夹**）
- 对 HEOS 设备进行分组和取消分组
- 清除播放列表

## 前提条件

1. 一台或多台[支持 HEOS 的产品](/home-assistant/integrations/heos#supported-devices)。
2. 可选：一个 [HEOS 账户](https://support.denon.com/app/answers/detail/a_id/17041)，用于访问音乐服务、播放列表和收藏夹。

{% include integrations/config_flow.md %}

{% note %}
集成的一个实例会将 HEOS 系统中的所有设备添加到 Home Assistant。通过发现功能设置时，它会自动选择最佳的 {% term host %}。如果配置的主机离线，集成将自动重新连接并故障转移到 HEOS 系统中的其他主机。
{% endnote %}

{% configuration_basic %}
Host:
    description: "你的支持 HEOS 的产品的主机名或 IP 地址（例如 \"192.168.1.2\"）。如果你有多个设备，请输入一个通过有线连接到局域网且始终通电的主机。"
{% endconfiguration_basic %}

## 配置选项

该集成提供以下配置选项。通过输入你的 HEOS 账户登录信息，集成将能够访问流媒体服务、播放列表、收藏夹和其他功能。当凭据被输入或更新时，集成将验证并登录你的 HEOS 账户，并在凭据保持有效期间确保 HEOS 系统保持登录状态。清除凭据将使 HEOS 系统退出你的账户。

1. 转到 **{% my integrations icon title="Settings > Devices & services" %}**。
2. 选择 **Denon HEOS**。选择 **Configure**。
3. 输入或清除你的 HEOS 账户凭据。
4. 选择 **Submit** 以保存选项。

{% configuration_basic %}
Username:
  description: "你的 HEOS 账户的用户名或电子邮件地址。"
Password:
  description: "你的 HEOS 账户的密码。"
{% endconfiguration_basic %}

## 重新配置

设置完成后，可以通过重新配置集成来更改用于访问 HEOS 系统的主机名或 IP 地址。

1. 转到 **{% my integrations icon title="Settings > Devices & services" %}**。
2. 选择 **Denon HEOS**。点击三个点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **Reconfigure**。
3. 输入新的[主机名或 IP 地址](/home-assistant/integrations/heos/#host)。
4. 点击 Submit 以完成重新配置。

## 移除

此集成遵循标准的集成移除流程。无需额外的步骤。

1. 转到 **{% my integrations icon title="Settings > Devices & services" %}**。
2. 选择 **Denon HEOS**。点击三个点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **Delete**。

除了标准的[媒体播放器动作](/home-assistant/integrations/media_player/#actions)之外，HEOS 集成还提供了控制分组音量和管理播放器队列的动作。

{% include integrations/actions.md %}

## 示例

### 播放媒体

#### 播放收藏项

你可以使用 `media_player.play_media` 动作按编号或名称播放 HEOS 收藏项。示例动作数据负载：

```yaml
action: media_player.play_media
data:
  entity_id: media_player.office
  media_content_type: "favorite"
  media_content_id: "1"
```

| 数据属性 | 可选 | 描述 |
| ---------------------- | -------- | ------------------------------------------------------------------- |
| `entity_id`            | yes      | 播放器的 `entity_id` |
| `media_content_type`   | no       | 设置为值 `favorite` |
| `media_content_id`     | no       | HEOS 收藏项的编号（例如 `1`）或名称（例如 `Thumbprint Radio`） |

#### 播放播放列表

你可以使用 `media_player.play_media` 动作播放 HEOS 播放列表。示例动作数据负载：

```yaml
action: media_player.play_media
data:
  entity_id: media_player.office
  media_content_type: "playlist"
  media_content_id: "Awesome Music"
```

| 数据属性 | 可选 | 描述 |
| ---------------------- | -------- | ----------------------------- |
| `entity_id`            | yes      | 播放器的 `entity_id` |
| `media_content_type`   | no       | 设置为值 `playlist` |
| `media_content_id`     | no       | HEOS 播放列表的名称 |

#### 播放快速选择

你可以使用 `media_player.play_media` 动作按编号或名称播放 HEOS 快速选择。示例动作数据负载：

```yaml
action: media_player.play_media
data:
  entity_id: media_player.office
  media_content_type: "quick_select"
  media_content_id": "1"
```

| 数据属性 | 可选 | 描述 |
| ---------------------- | -------- | -------------------------------------------------------------------- |
| `entity_id`            | yes      | 播放器的 `entity_id` |
| `media_content_type`   | no       | 设置为值 `quick_select` |
| `media_content_id`     | no       | 快速选择编号（例如 `1`）或名称（例如 `Quick Select 1`） |

#### 播放 URL

你可以使用 `media_player.play_media` 动作通过 HEOS 媒体播放器播放 URL。HEOS 播放器必须能够访问该 URL。

{% note %}
由于 HEOS 固件的限制，URL（`media_content_type`）必须不超过 255 个字符。
{% endnote %}

示例动作数据负载：

```yaml
action: media_player.play_media
data:
  entity_id: media_player.office
  media_content_type: "url"
  media_content_id: "http://path.to/stream.mp3"
```

| 数据属性 | 可选 | 描述 |
| ---------------------- | -------- | ------------------------------------------------ |
| `entity_id`            | yes      | 用于播放 URL 的播放器的 `entity_id` |
| `media_content_type`   | no       | 设置为值 `url` |
| `media_content_id`     | no       | 流媒体的完整 URL（最多 255 个字符） |

#### 播放队列项

你可以使用 `media_player.play_media` 动作播放/跳转到播放器队列中的某个项目。将 `media_content_type` 设置为 `queue`，并将 `media_content_id` 设置为播放队列中某个项目的索引（从 1 开始）。可以使用 `heos.get_queue` 动作枚举播放队列。示例动作数据负载：

```yaml
action: media_player.play_media
data:
  entity_id: media_player.office
  media_content_type: "queue"
  media_content_id: "1"
```

| 数据属性 | 可选 | 描述 |
| ---------------------- | -------- | ----------------------------- |
| `entity_id`            | yes      | 播放器的 `entity_id` |
| `media_content_type`   | no       | 设置为值 `queue` |
| `media_content_id`     | no       | 队列索引（例如 `1`） |

### 播放器分组

#### Join

要将 HEOS 媒体播放器组合在一起以进行同步播放，请使用 `media_player.join` 动作。

{% note %}
所有 `group_members` 都必须是 HEOS 媒体播放器。
{% endnote %}

下面的示例动作数据负载将把 `media_player.office` 的播放扩展到 `media_player.kitchen` 和 `media_player.bathroom` 播放器：

```yaml
action: media_player.join
data:
  entity_id: media_player.office
  group_members:
    - media_player.kitchen
    - media_player.bathroom
```

| 数据属性 | 可选 | 描述 |
| ---------------------- | -------- | ---------------------------------------------------------------------------------------------------- |
| `entity_id`            | yes      | 其播放将被扩展到 `group_members` 中指定的播放器的媒体播放器实体。 |
| `group_members`        | no       | 将与来自 `entity_id` 的播放同步的播放器实体。 |

#### Unjoin

要将 HEOS 播放器从分组中移除，请使用 `media_player.unjoin` 动作。

```yaml
action: media_player.unjoin
data:
  entity_id: media_player.office
```

| 数据属性 | 可选 | 描述 |
| ---------------------- | -------- | ------------------------------------------------ |
| `entity_id`            | yes      | 将此媒体播放器从任何播放器分组中移除。 |


{% note %}

如果 HEOS 设备无法处理动作，动作可能会失败。例如，当队列为空时尝试调用 `media_player.clear_playlist` 将导致错误。为防止这种情况中断脚本或自动化，请在动作调用中设置 [`continue_on_error: true`](/home-assistant/docs/automation/building-blocks/#continuing-on-error)。
{% endnote %}

## 支持的设备

Denon 和 Marantz 目前没有发布支持 HEOS 的设备清单，但自 2013 年以来，许多接收机和 hi-fi 产品开始包含 HEOS。请查询你的产品型号以确认是否支持：

- Denon [在线手册](https://www.denon.com/en-us/online-manuals.html)和[产品存档](https://www.denon.com/en-us/support/product-archive/)
- Marantz [在线手册](https://www.marantz.com/en-us/support/online-manuals.html)和[产品存档](https://www.marantz.com/en-us/category/archive/)

## 不支持的设备

2013 年之前的 Denon 和 Marantz 产品以及非网络连接的产品（例如黑胶唱机和某些 CD 播放器）不支持 HEOS。

## 数据更新

当数据和实体状态实时变化时，HEOS 会通过本地网络将数据推送到 Home Assistant。

## 已知限制

- AVR 接收机功能（例如区域选择/控制和电源开/关）无法通过此集成进行控制。请使用[通用媒体播放器](/home-assistant/integrations/universal/#denon-avr--heos)将 AVR 接收机功能与此集成结合使用。
- 不支持 {% term TTS %}。
- 由于 HEOS 固件的限制，`play_media` 动作中可使用的 URL 的最大长度为 255 个字符。

## 日志和诊断

HEOS 集成支持 [Home Assistant 调试日志和诊断](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)。诊断信息在集成条目级别和设备级别均可用。

## 故障排除

### 缺少收藏夹

#### 症状："The HEOS System is not logged in: Enter credentials in the integration options to access favorites and streaming services"

上述消息在集成启动期间被记录，并且集成的 media_player 实体的 `source_list` 属性为空。尝试为 `favorite` 和 `playlist` 调用 `media_player.play_media` 动作将会失败。集成的其他功能不受影响。

##### 描述

要访问收藏夹、播放列表和流媒体服务等功能，HEOS 系统必须登录到你的 HEOS 账户。当配置选项中未输入凭据且 HEOS 系统处于未登录状态时，会发生这种情况。

##### 解决方法

如果你想访问播放列表、收藏夹和流媒体服务，请在[配置选项](#configuration-options)中输入你的 HEOS 账户凭据；否则，可以忽略记录的警告。如果输入了凭据，集成将确保在凭据保持有效期间 HEOS 系统保持登录状态。

### 提交配置选项时出错

#### 症状："Invalid authentication"

##### 描述

集成无法使用提供的凭据登录 HEOS 系统。一条信息性日志消息包含具体原因，例如：`User not found (10)` 或 `Invalid credentials (6)`。

##### 解决方法

通过登录 HEOS 移动应用来验证你的凭据，然后在配置选项中重新输入你的凭据并再次尝试提交。

#### 症状："Unexpected error"

##### 描述

登录或登出你的 HEOS 账户时发生了意外错误。一条错误级别的日志消息包含错误信息。

##### 解决方法

对集成所连接的主机进行断电重启，然后重试。如果问题仍然存在，请提交 issue 并附上错误信息。
