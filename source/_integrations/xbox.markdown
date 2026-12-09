---
description: 在 Home Assistant 中设置 Xbox 设备的说明。
ha_release: 0.117
ha_domain: xbox
---

**Xbox** {% term integration %} 允许您将 Home Assistant 连接到 **Xbox Network**。

## 关于 Xbox Network

Xbox Network 是 Microsoft 面向 Xbox 主机和 Windows PC 的在线游戏与娱乐服务。您可以使用 Xbox Network 进行多人游戏。它提供好友和派对等社交功能、云存档以及数字游戏购买。Xbox Network 还提供对应用和在线服务的访问。该平台连接玩家、管理个人资料，并为整个 Xbox 生态系统提供在线功能支持。

## 如何使用此集成

Home Assistant 的 Xbox {% term integration %} 让您可以监控和控制 Xbox One（及更新）主机，并跟踪您在 Xbox Network 上的好友。它会公开您主机的状态和活动，并提供与好友相关的在线状态和活动信息，您可以在仪表盘和自动化中使用这些信息。

## 前提条件

- 您必须使用**非儿童 Xbox 账户**（18 岁以上）登录。
- 要启用媒体播放器和遥控器实体，请确保在 Xbox 上的 **Settings** > **Devices & connections** > **Remote features** 中开启了**远程功能**。
- Home Assistant 通过 Home Assistant Link 的账户关联服务，使用 OAuth2 连接到 **Xbox Network**。要使用此功能，您的 {% term "configuration.yaml" %} 必须包含 `cloud:` 或 `default_config:`。

{% include integrations/config_flow.md %}

## 跟踪好友的在线状态

**Xbox 集成**允许跟踪您好友的在线状态、活动和其他信息。要添加好友，请前往 {% my integration domain="xbox" title="**Settings** > **Devices & services** > **Xbox**" %}，然后选择 **{% icon "mdi:plus" %} Add friend**。

添加后，将出现一个新设备，其中包含与您自己的 Xbox 账户相同的一组实体，让您可以跟踪好友的活动。

## 支持的设备

- Xbox One (S/X)
- Xbox Series S/X

## 媒体播放器

Xbox 媒体播放器平台将为链接到您 Microsoft 账户的每台主机制建媒体播放器实体。这些实体将显示当前运行的应用和播放控制，以及媒体浏览器实现，让您可以启动任何已安装的应用程序。

要启动应用或返回 Xbox 仪表盘，请使用[**播放指定媒体**](/home-assistant/actions/media_player.play_media/)动作，并选择您的 Xbox 媒体播放器作为目标。将 **Media content ID** 设置为 `Home` 以返回仪表盘，或输入应用的产品 ID。

您可以在 {% my tools_events title="**Settings** > **Tools** > **Events**" %} 中监听 `call_service` 事件来查找产品 ID。在另一个浏览器标签页中，打开您主机的媒体浏览器并选择一个应用或游戏。事件数据中将显示产品 ID。

## 遥控器

Xbox 遥控器平台将为链接到您 Microsoft 账户的每台主机制建遥控器（Remote）实体。这些实体允许您开关主机，并向主机发送手柄或文本输入。

要向 Xbox 主机发送手柄命令或文本输入，请使用 **Send remote command** 动作，并选择您的 Xbox 遥控器作为目标。

支持的手柄命令包括：

- `A`, `B`, `X`, `Y`
- `Up`, `Down`, `Left`, `Right`
- `Menu`
- `View`
- `Nexus`
- `WakeUp`, `TurnOff`, `Reboot`
- `Mute`, `Unmute`
- `Play`, `Pause`, `Next`, `Previous`
- `GoHome`, `GoBack`
- `ShowGuideTab`, `ShowGuide`

{% note %}

任何与受支持命令**不**匹配的值都将作为字面文本输入发送。要强制发送与命令匹配的文本，请在其前面加上 `text:`，例如 `text:A`

{% endnote %}

## Xbox 自动化示例

这些示例展示了在自动化中使用 Xbox 媒体播放器和遥控器实体的常见方式。在这些示例中，`media_player.xboxone` 和 `remote.xboxone` 是示例实体 ID。请将它们替换为您的 Xbox 媒体播放器和遥控器实体的实体 ID。

{% include docs/paste_yaml_tip.md %}

### 自动化：夜间返回 Xbox 仪表盘

此自动化每晚 23:00 将 Xbox 返回到仪表盘。

- **触发器**：时间
  - **时间**：`23:00:00`
- **动作**：播放指定媒体
  - **目标**：Xbox One（`media_player.xboxone`）
  - **媒体内容 ID**：`Home`
  - **媒体内容类型**：`app`

{% details "夜间返回 Xbox 仪表盘的 YAML 示例" %}

{% example %}
automation: |
  alias: "Return to the Xbox dashboard at night"
  triggers:
    - trigger: time
      at: "23:00:00"
  actions:
    - action: media_player.play_media
      target:
        entity_id: media_player.xboxone
      data:
        media_content_id: "Home"
        media_content_type: app
{% endexample %}

{% enddetails %}

### 自动化：在设定时间启动应用

此自动化每周五晚上在 Xbox 上启动 Netflix。请将示例产品 ID 替换为您要启动的应用的产品 ID。

- **触发器**：时间
  - **时间**：`19:30:00`
- **条件**：时间
  - **星期**：星期五
- **动作**：播放指定媒体
  - **目标**：Xbox One（`media_player.xboxone`）
  - **媒体内容 ID**：`9WZDNCRFJ3TJ`
  - **媒体内容类型**：`app`

{% details "在设定时间启动应用的 YAML 示例" %}

{% example %}
automation: |
  alias: "Launch Netflix on Friday evening"
  triggers:
    - trigger: time
      at: "19:30:00"
  conditions:
    - condition: time
      weekday:
        - fri
  actions:
    - action: media_player.play_media
      target:
        entity_id: media_player.xboxone
      data:
        media_content_id: "9WZDNCRFJ3TJ"
        media_content_type: app
{% endexample %}

{% enddetails %}

### 自动化：发送手柄按键

此自动化在设定时间向 Xbox 发送 **A** 按键命令。

- **触发器**：时间
  - **时间**：`20:00:00`
- **动作**：发送遥控命令
  - **目标**：Xbox One（`remote.xboxone`）
  - **命令**：`A`

{% details "发送手柄按键的 YAML 示例" %}

{% example %}
automation: |
  alias: "Send the A button command to the Xbox"
  triggers:
    - trigger: time
      at: "20:00:00"
  actions:
    - action: remote.send_command
      target:
        entity_id: remote.xboxone
      data:
        command: "A"
{% endexample %}

{% enddetails %}

### 自动化：发送多个手柄按键

此自动化向 Xbox 发送一串简短的手柄命令序列。您可以调整这些命令以匹配您希望主机执行的操作。

- **触发器**：时间
  - **时间**：`20:05:00`
- **动作**：发送遥控命令
  - **目标**：Xbox One（`remote.xboxone`）
  - **命令**：`Right`, `Right`, `A`
  - **延迟秒数**：`0.1`

{% details "发送多个手柄按键的 YAML 示例" %}

{% example %}
automation: |
  alias: "Send multiple controller commands to the Xbox"
  triggers:
    - trigger: time
      at: "20:05:00"
  actions:
    - action: remote.send_command
      target:
        entity_id: remote.xboxone
      data:
        command:
          - Right
          - Right
          - "A"
        delay_secs: 0.1
{% endexample %}

{% enddetails %}

### 图片元素卡片

下面是一个图片元素（picture elements）卡片，可以添加到仪表盘中，在您的前端提供 Xbox 手柄界面。它使用 **Send remote command** 动作。请将 `remote.xboxone` 和 `media_player.xboxone` 替换为您实体的名称。由 [@SeanPM5](https://github.com/SeanPM5) 和 [@hunterjm](https://github.com/hunterjm) 提供。

<p class='img'>
  <img src='/home-assistant/images/integrations/xbox/xbox_picture_entity.png' alt='Screenshot showing Xbox Controller in a dashboard.'>
  截图显示仪表盘中的 Xbox 手柄。
</p>

{% details "显示 YAML 配置" %}

```yaml
type: picture-elements
image: >-
  data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMjEwIiBoZWlnaHQ9IjkwIiB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6Y2M9Imh0dHA6Ly9jcmVhdGl2ZWNvbW1vbnMub3JnL25zIyIgeG1sbnM6ZGM9Imh0dHA6Ly9wdXJsLm9yZy9kYy9lbGVtZW50cy8xLjEvIiB4bWxuczpyZGY9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkvMDIvMjItcmRmLXN5bnRheC1ucyMiPgogPG1ldGFkYXRhPgogIDxyZGY6UkRGPgogICA8Y2M6V29yayByZGY6YWJvdXQ9IiI+CiAgICA8ZGM6Zm9ybWF0PmltYWdlL3N2Zyt4bWw8L2RjOmZvcm1hdD4KICAgIDxkYzp0eXBlIHJkZjpyZXNvdXJjZT0iaHR0cDovL3B1cmwub3JnL2RjL2RjbWl0eXBlL1N0aWxsSW1hZ2UiLz4KICAgIDxkYzp0aXRsZS8+CiAgIDwvY2M6V29yaz4KICA8L3JkZjpSREY+CiA8L21ldGFkYXRhPgogPGc+CiAgPHRpdGxlPmJhY2tncm91bmQ8L3RpdGxlPgogIDxyZWN0IGlkPSJjYW52YXNfYmFja2dyb3VuZCIgeD0iLTEiIHk9Ii0xIiB3aWR0aD0iODAyIiBoZWlnaHQ9IjYwMiIgZmlsbD0ibm9uZSIvPgogPC9nPgogPGNpcmNsZSBjeD0iOTkuMTgiIGN5PSIyMCIgcj0iMTQiIGZpbGw9IiNmZmYiLz4KIDxjaXJjbGUgY3g9IjE0OC4xOCIgY3k9IjU0IiByPSIxMC41IiBmaWxsPSIjMzMzIiBzdHJva2U9IiNmZmYiLz4KIDxwYXRoIGQ9Im0xNTMuMTYgNTkuMzVjLTAuMTEgMC4yMDYtMC4zNCAwLjMyNS0wLjYyNyAwLjMyNWgtMS4zNjhjLTAuNDU1IDAtMC45ODQtMC4yODktMS4yMy0wLjY3MmwtMS43MDEtMi42NTdjLTAuMDMtMC4wNDUtMC4wNTUtMC4wNjItMC4wNjItMC4wNjQgNGUtMyAyZS0zIC0wLjAyMSAwLjAxOC0wLjA1MSAwLjA2NWwtMS43MDkgMi42NTdjLTAuMjQ3IDAuMzgzLTAuNzc2IDAuNjcxLTEuMjMgMC42NzFoLTEuMzUzYy0wLjI4OCAwLTAuNTE2LTAuMTE4LTAuNjI4LTAuMzI0LTAuMTExLTAuMjA2LTAuMDg1LTAuNDYzIDAuMDczLTAuNzAzbDIuOTc2LTQuNTQ1YTAuNzA0IDAuNzA0IDAgMCAwIDJlLTMgLTAuNjc2bC0yLjY0LTQuMDc0Yy0wLjE1NS0wLjI0MS0wLjE4LTAuNDk4LTAuMDY5LTAuNzA0IDAuMTEzLTAuMjA2IDAuMzQyLTAuMzI0IDAuNjMtMC4zMjRoMS4yODZjMC40NTcgMCAwLjk4NCAwLjI5MiAxLjIyNSAwLjY4bDEuNDkgMi4zODVhMC4yMyAwLjIzIDAgMCAwIDAuMDQ4IDAuMDU3YzNlLTMgLThlLTMgMC4wMi0wLjAyNCAwLjA0LTAuMDU3bDEuNDU1LTIuMzhjMC4yMzktMC4zOSAwLjc2NC0wLjY4NSAxLjIyMi0wLjY4NWgxLjI2N2MwLjI4NyAwIDAuNTE2IDAuMTE4IDAuNjI4IDAuMzI0IDAuMTEzIDAuMjA2IDAuMDg5IDAuNDYyLTAuMDY3IDAuNzA0bC0yLjY1OCA0LjE1YTAuNjk5IDAuNjk5IDAgMCAwIDVlLTMgMC42NzVsMi45NyA0LjQ3YzAuMTU5IDAuMjQgMC4xODcgMC40OTYgMC4wNzYgMC43MDJ6IiBmaWxsPSIjMmQ4OWVmIi8+CiA8Y2lyY2xlIGN4PSIxNjguMTgiIGN5PSI3NCIgcj0iMTAuNSIgZmlsbD0iIzMzMyIgc3Ryb2tlPSIjZmZmIi8+CiA8cGF0aCBkPSJtMTczLjU3IDc5LjM2MmMtMC4xMzQgMC4yLTAuMzY4IDAuMzE0LTAuNjQyIDAuMzE0aC0xLjExM2MtMC40OCAwLTAuOTc1LTAuMzQtMS4xNDctMC43ODlsLTAuNDktMS4yNzVhMC42NDIgMC42NDIgMCAwIDAtMC41MzItMC4zNjVoLTMuMDM2YTAuNjIgMC42MiAwIDAgMC0wLjUyIDAuMzY0bC0wLjQ2IDEuMjY3Yy0wLjE2MyAwLjQ0Ny0wLjY2MyAwLjc5OC0xLjE0IDAuNzk4aC0xLjA1M2MtMC4yNzMgMC0wLjUwOC0wLjExNS0wLjY0NC0wLjMxMy0wLjEzNi0wLjE5OS0wLjE1Ny0wLjQ1OS0wLjA1OC0wLjcxM2wzLjcxNi05LjU0YTEuMjkzIDEuMjkzIDAgMCAxIDEuMTUtMC43ODZoMS4wNDdjMC40OCAwIDAuOTc2IDAuMzM2IDEuMTU0IDAuNzgxbDMuODIgOS41NDVjMC4xMDQgMC4yNTMgMC4wODUgMC41MTMtMC4wNSAwLjcxMnptLTUuNDY3LTcuMjU3LTAuOTI2IDIuNTQyYy0wLjAyIDAuMDU1LTAuMDE4IDAuMDk1LThlLTMgMC4xMDkgMC4wMSAwLjAxMyAwLjA0NiAwLjAzIDAuMTA0IDAuMDNoMS42ODFjMC4wNjcgMCAwLjA5Ny0wLjAxOCAwLjEwMy0wLjAyOCA3ZS0zIC0wLjAxMSAwLjAxNC0wLjA0NS0wLjAxLTAuMTA3eiIgZmlsbD0iIzVkYzIxZSIvPgogPGNpcmNsZSBjeD0iMTg4LjE4IiBjeT0iNTQiIHI9IjEwLjUiIGZpbGw9IiMzMzMiIHN0cm9rZT0iI2ZmZiIvPgogPHBhdGggZD0ibTE5My41NCA1OC4xMThhMy40MiAzLjQyIDAgMCAxLTEuMTEgMS4zMThjLTAuNDY3IDAuMzI3LTEuMDQ2IDAuNTMzLTEuNzIyIDAuNjA3LTAuNDE1IDAuMDQzLTEuMzc1IDAuMDctMi44NTUgMC4wOGgtMy4yNzZjLTAuNTUxIDAtMS0wLjQ0OC0xLTF2LTEwLjI0NWMwLTAuNTUyIDAuNDQ5LTEgMS0xaDMuOTYyYzAuOTQ1IDAgMS42MzQgMC4wMzkgMi4xMDYgMC4xMTkgMC40OTYgMC4wODQgMC45NDcgMC4yNjMgMS4zNCAwLjUzIDAuMzk4IDAuMjc1IDAuNzMgMC42MzYgMC45ODYgMS4wNzQgMC4yNjcgMC40NTQgMC40MDIgMC45NjcgMC40MDIgMS41MjMgMCAwLjYwNi0wLjE2NSAxLjE2OS0wLjQ5MSAxLjY3M2EzLjA2IDMuMDYgMCAwIDEtMC42OTIgMC43NThsLTAuMDIzIDAuMDE3IDAuMDE4IDAuMDFjMC40NTQgMC4yMjQgMC44MyAwLjUyOSAxLjEyIDAuOTA1IDAuNDIyIDAuNTUzIDAuNjM3IDEuMjA3IDAuNjM3IDEuOTQ4YTMuNzkgMy43OSAwIDAgMS0wLjQwMSAxLjY4NHptLTMuNDM3LTIuODk2Yy0wLjE5NS0wLjA2OS0wLjY5NC0wLjE1LTEuOTY4LTAuMTVoLTEuMjJhMC4zNCAwLjM0IDAgMCAwLTAuMzQgMC4zNHYxLjc1OWMwIDAuMTg4IDAuMTUzIDAuMzQgMC4zNCAwLjM0aDEuNDk3YzEuMDE4IDAgMS4zOTgtMC4wMzQgMS41MzctMC4wNjMgMC4yODQtMC4wNTMgMC41MDItMC4xNyAwLjY3Mi0wLjM2IDAuMTYzLTAuMTg0IDAuMjQzLTAuNDM1IDAuMjQzLTAuNzYzIDAtMC4yODMtMC4wNjMtMC41MS0wLjE5My0wLjY5OWExLjEwNyAxLjEwNyAwIDAgMC0wLjU2OC0wLjQwNHptLTMuMTg4LTIuNzM4aDAuODY1YzAuODk1IDAgMS40NTQtMC4wMTMgMS42NjEtMC4wMzcgMC4zMjItMC4wMzggMC41NzQtMC4xNDcgMC43NDktMC4zMiAwLjE2Ni0wLjE2NyAwLjI0Ny0wLjM4NyAwLjI0Ny0wLjY3MiAwLTAuMTM2LTAuMDE3LTAuMjYtMC4wNTItMC4zNjctMC4wNTEtMC4xNi0wLjI5LTAuNDIyLTAuNDQ3LTAuNDg4LTAuMTEtMC4wNDctMC4yNC0wLjA4LTAuMzktMC4wOTgtMC4yMTMtMC4wMjUtMC44NzMtMC4wMzctMS45NTgtMC4wMzdoLTAuNjc0YTAuMzQgMC4zNCAwIDAgMC0wLjM0IDAuMzR2MS4zMzljMCAwLjE4OCAwLjE1MiAwLjM0IDAuMzQgMC4zNHoiIGZpbGw9IiNlMTEiLz4KIDxjaXJjbGUgY3g9IjE2OC4xOCIgY3k9IjM0IiByPSIxMC41IiBmaWxsPSIjMzMzIiBzdHJva2U9IiNmZmYiLz4KIDxwYXRoIGQ9Im0xNzMuMTMgMjkuMzUzLTMuMjY5IDUuMTZjLTAuMTQ5IDAuMjM2LTAuMjggMC42ODctMC4yOCAwLjk2NXYzLjI0OWEwLjk1IDAuOTUgMCAwIDEtMC45NDggMC45NDhoLTAuOTE2YTAuOTUgMC45NSAwIDAgMS0wLjk0OS0wLjk0OHYtMy4yNjRjMC0wLjI3OS0wLjEzLTAuNzI5LTAuMjgtMC45NjRsLTMuMjU0LTUuMTQ2Yy0wLjE1Mi0wLjI0My0wLjE3Ni0wLjUtMC4wNjItMC43MDUgMC4xMTMtMC4yMDUgMC4zNDMtMC4zMjMgMC42MjktMC4zMjNoMS4yOTNjMC40NiAwIDAuOTgzIDAuMjk3IDEuMjE5IDAuNjkybDEuODgzIDMuMTY3YzAuMDEzIDAuMDIgMC4wMjMgMC4wMzUgMC4wMzMgMC4wNDUgNGUtMyAtMC4wMSAwLjAxMy0wLjAyNCAwLjAyNS0wLjA0NGwxLjg0NC0zLjE2M2MwLjIzMi0wLjM5OCAwLjc1NC0wLjY5NyAxLjIxNS0wLjY5N2gxLjI1MmMwLjI4NyAwIDAuNTE2IDAuMTE4IDAuNjI5IDAuMzI0IDAuMTE0IDAuMjA1IDAuMDkgMC40NjItMC4wNjQgMC43MDR6IiBmaWxsPSIjZmZjNDBkIi8+CiA8ZyBmaWxsPSIjMzMzIj4KICA8cGF0aCBkPSJtMzYuMzk3IDQ2LjY5YzAgMC42MDQgMC40OSAxLjA5NCAxLjA5MyAxLjA5NGgxMi4xOXYxMi40MzJoLTEyLjE5Yy0wLjYwMyAwLTEuMDkzIDAuNDktMS4wOTMgMS4wOTN2MTIuMTkxaC0xMi40MzR2LTEyLjE5YzAtMC42MDQtMC40OS0xLjA5NC0xLjA5My0xLjA5NGgtMTIuMTl2LTEyLjQzMmgxMi4xOWMwLjYwMyAwIDEuMDkzLTAuNDkgMS4wOTMtMS4wOTN2LTEyLjE5MWgxMi40MzR6IiBzdHJva2U9IiNmZmYiLz4KICA8cGF0aCBkPSJtMTA0LjY0IDguMjQ1Yy0zLjA3NSAwLjE4NC01LjA5OCAxLjQ5OC01LjU4OCAxLjg0OC0wLjQ3My0wLjM0My0yLjQyNS0xLjU5Ny01LjM4My0xLjgyNSAxLjY3OC0wLjc5MiAzLjUzMi0xLjI2OCA1LjUwOC0xLjI2OCAxLjk2IDAgMy43OTcgMC40NjYgNS40NjQgMS4yNDV6bS01LjU4NyA4LjdjNi43ODggNS4yNDIgOC44ODggOS42MjIgOS41MzUgMTEuOTczLTIuMzcxIDIuNTAzLTUuNzAyIDQuMDgyLTkuNDEyIDQuMDgyLTMuODEzIDAtNy4yMTQtMS42OC05LjU5NS00LjMwMyAwLjcxOC0yLjQwMiAyLjg5MS02LjY3MSA5LjQ3Mi0xMS43NTN6bTguMzYxLTYuOTJjMi44ODQgMi4zODggNC43NjIgNS45NDcgNC43NjMgOS45NzUgMCAyLjc5Ny0wLjkwOSA1LjM3Ni0yLjQxOCA3LjQ5OSAwLjMyNS02LjYzNy03LjA2Ny0xMy44MzgtNy4wNjctMTMuODM4IDAuMjY4LTEuNDc2IDIuOTc4LTIuODA3IDQuNzIyLTMuNjM2em0tMTYuNTY1IDAuMDc3YzEuNzQ0IDAuODMyIDQuMzA3IDIuMTM0IDQuNTY4IDMuNTY1IDAgMC03LjEzMyA2Ljk1Ni03LjA3MyAxMy40OTdhMTIuOTI2IDEyLjkyNiAwIDAgMS0yLjE2Ny03LjE2MWMwLTMuOTg3IDEuODM4LTcuNTE2IDQuNjcyLTkuOXoiLz4KICA8cGF0aCBkPSJtOTkuNzYxIDY1LjIzMmgtMS41MzY0djcuNjgyMmgxLjUzNjR2LTcuNjgyMm0zLjcxMDUgMS42NjctMS4wOTA5IDEuMDkwOWMxLjI1OTkgMS4wMTQgMS45ODk3IDIuNTQyOCAxLjk4OTcgNC4xNTYxYTUuMzc3NSA1LjM3NzUgMCAwIDEtNS4zNzc1IDUuMzc3NWMtMi45NjUzIDAtNS4zNzc1LTIuMzk2OC01LjM3NzUtNS4zNzc1IDAtMS42MDU2IDAuNzI5ODEtMy4xNDIgMS45ODItNC4xNjM3bC0xLjA4MzItMS4wODMyYy0yLjkxMTUgMi40NzM3LTMuMjY0OSA2LjgzNzEtMC43OTEyNiA5Ljc0ODcgMi40NzM3IDIuOTAzOSA2LjgzNzEgMy4yNTcyIDkuNzQ4NyAwLjc4MzU4IDEuNTUxOC0xLjMxMzYgMi40MzUyLTMuMjQ5NiAyLjQzNTItNS4yODUzIDAtMi4wMjA0LTAuODkxMTMtMy45NDEtMi40MzUyLTUuMjQ2OXoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2Utd2lkdGg9Ii43NjgyMiIgc3R5bGU9InBhaW50LW9yZGVyOnN0cm9rZSBmaWxsIG1hcmtlcnMiLz4KIDwvZz4KPC9zdmc+Cg==
elements:
  - type: service-button
    title: ""
    action: remote.send_command
    service_data:
      entity_id: remote.xboxone
      command: Up
    style:
      top: 45.35%
      left: 14.3%
      width: 6.2%
      height: 15%
      overflow: hidden
  - type: service-button
    title: ""
    action: remote.send_command
    service_data:
      entity_id: remote.xboxone
      command: Down
    style:
      top: 74.7%
      left: 14.3%
      width: 6.2%
      height: 15%
      overflow: hidden
  - type: service-button
    title: ""
    action: remote.send_command
    service_data:
      entity_id: remote.xboxone
      command: Left
    style:
      top: 60%
      left: 8.05%
      height: 14.4%
      width: 6.4%
      overflow: hidden
  - type: service-button
    title: ""
    action: remote.send_command
    service_data:
      entity_id: remote.xboxone
      command: Right
    style:
      top: 60%
      left: 20.65%
      height: 14.4%
      width: 6.4%
      overflow: hidden
  - type: service-button
    title: ""
    action: remote.send_command
    service_data:
      entity_id: remote.xboxone
      command: "A"
    style:
      top: 82.5%
      left: 80.05%
      width: 10.5%
      height: 24.4%
      border-radius: 100%
      overflow: hidden
  - type: service-button
    title: ""
    action: remote.send_command
    service_data:
      entity_id: remote.xboxone
      command: "X"
    style:
      top: 60.0%
      left: 70.6%
      width: 10.5%
      height: 24.4%
      border-radius: 100%
      overflow: hidden
  - type: service-button
    title: ""
    action: remote.send_command
    service_data:
      entity_id: remote.xboxone
      command: "B"
    style:
      top: 60.0%
      left: 89.5%
      width: 10.5%
      height: 24.4%
      border-radius: 100%
      overflow: hidden
  - type: service-button
    title: ""
    action: remote.send_command
    service_data:
      entity_id: remote.xboxone
      command: "Y"
    style:
      top: 37.9%
      left: 80.05%
      width: 10.5%
      height: 24.4%
      border-radius: 100%
      overflow: hidden
  - type: service-button
    title: ""
    action: remote.toggle
    service_data:
      entity_id: remote.xboxone
    style:
      top: 80.2%
      left: 47.2%
      width: 7%
      height: 16%
      border-radius: 100%
      overflow: hidden
  - type: service-button
    title: ""
    action: remote.send_command
    service_data:
      entity_id: remote.xboxone
      command: Nexus
    style:
      top: 22.2%
      left: 47.2%
      width: 13.4%
      height: 31.2%
      border-radius: 100%
      overflow: hidden
```

{% enddetails %}

## 二进制传感器

**Xbox 二进制传感器平台**会自动跟踪您自己账户以及您好友的在线状态和活动。

| 实体名称                      | 描述                                                            |
| -------------------------------- | ---------------------------------------------------------------------- |
| (*Gamertag* )                    | 显示账户的在线状态。实体的属性提供额外信息，包括真实姓名和个人简介。 |
| **In game**                      | 显示账户当前是否正在玩游戏。                   |

## 传感器

与二进制传感器类似，**Xbox 传感器平台**会监控您的账户和好友，提供有关其活动和成就的详细信息。

| 实体名称                 | 描述                                                                |
| --------------------------- | -------------------------------------------------------------------------- |
| **Status**                  | 显示账户在 Xbox Network 上显示的文本状态。         |
| **Gamerscore**              | 显示账户的游戏分数（Gamerscore）。                                         |
| **Friends**                 | 显示账户的互为好友关系的数量。         |
| **Followers**               | 显示关注该账户的人数。                       |
| **Following**               | 显示该账户关注的人数。                      |
| **Last online**             | 显示账户最后一次在线活动的时间。                      |
| **In party**                | 如果用户当前在派对聊天中，则显示派对聊天中的人数。 |
| **Party join restrictions** | 显示账户当前所在派对的加入限制，为 `Invite-only` 或 `Joinable`。 |
| **Now playing**             | 显示当前正在玩的游戏标题。更多详细信息（如简短描述、类型、开发商、年龄分级和成就进度）可在实体的属性中查看。 |

### 存储传感器

这些传感器跟踪您自己的 **Xbox 主机**以及已连接存储设备的存储情况。

| 实体名称 | 描述 |
| ---------------- | -------------------------------------------------------------------------- |
| **Total space: *{name}*** | 报告设备的总存储容量。每台 Xbox 主机以及每个已连接的内部和外部存储设备都会创建一个单独的传感器。 |
| **Free space: *{name}*** | 报告设备上可用（未使用）的存储空间。每台 Xbox 主机以及每个已连接的内部和外部存储设备都会创建一个单独的传感器。 |

## 图像

图像实体为 Xbox 账户或该账户当前正在玩的游戏提供图片。与游戏相关的图像实体仅在某款游戏正在被游玩时可用。

| 实体名称      | 描述                                                                            |
| ---------------- | -------------------------------------------------------------------------------------- |
| **Avatar**       | 显示您或您好友的经典 Xbox 虚拟形象（如有）。您可以使用 [Xbox Original Avatars 应用](https://apps.microsoft.com/detail/9nblgggz5qdq?ocid=webpdpshare)创建或自定义您自己的虚拟形象。 |
| **Gamerpic**     | 显示在 Xbox Network 上代表您或您好友的当前 **Gamerpic**。 |
| **Now playing**  | 显示您或您好友当前正在玩的游戏的封面图。          |
| **Box art**      | 游戏的官方盒装封面图。图像尺寸：1080 × 1080 像素。         |
| **Poster**       | 游戏的官方海报图。图像尺寸：720 × 1080 像素。         |
| **Branded key art** | 游戏的实体盒装封面图，展示游戏包装的品牌正面封面。图像尺寸：584 × 800 像素。 |
| **Feature promotional square art** | 游戏的方形宣传图。图像尺寸：1080 × 1080 像素。 |
| **Superhero art** |	展示关键角色、主题或视觉元素的游戏主视觉图。图像尺寸：1920 × 1080 像素。 |
| **Titled hero art** |	将游戏标题或标志融入画面中的游戏主视觉图。图像尺寸：1920 × 1080 像素。 |

## 媒体来源

Xbox 媒体来源平台让您可以通过媒体浏览器面板浏览您自己以及社区的游戏剪辑或截图，以及您玩过的游戏的宣传图片。与其他任何媒体来源 {% term integration %} 一样，您还可以将这些剪辑发送到受支持的媒体播放器，例如 Chromecast。

## 手动 OAuth2 配置

{% warning %}
这些步骤不是必需的，而且如果遇到问题，也不会提供支持。
{% endwarning %}

如果您不想使用 Home Assistant 账户关联服务，并且您的实例已通过 HTTPS 对外公开，则可以按照以下步骤手动配置本地实现：

- 在 [Azure AD](https://portal.azure.com/#blade/Microsoft_AAD_RegisteredApps/ApplicationsListBlade) 中注册一个新应用程序
  - 为您的应用命名
  - 在支持的账户类型下选择 "Personal Microsoft accounts only"
  - 对于重定向 URI，添加：`https://my.home-assistant.io/redirect/oauth`
- 复制您的应用程序（客户端）ID 以备后用
- 在应用页面上，导航到 "Certificates & secrets"
  - 生成一个新的客户端密钥并保存以备后用

然后，您可以将凭据添加到[应用程序凭据](/home-assistant/integrations/application_credentials/)中，接着设置该 {% term integration %}。

{% details "我已手动禁用 My Home Assistant" %}

如果您的安装中没有 [My Home Assistant](/home-assistant/integrations/my)，
您可以使用 `<HOME_ASSISTANT_URL>/auth/external/callback` 作为重定向 URI。

`<HOME_ASSISTANT_URL>` 必须与配置/身份验证过程中使用的地址相同。

内部示例：`http://192.168.0.2:8123/auth/external/callback`、`http://homeassistant.local:8123/auth/external/callback`。

{% enddetails %}

## 数据更新

此集成每 10 分钟将您的主机与 Xbox Network 同步一次。主机状态（包括电源状态和当前正在播放的媒体）每 10 秒刷新一次。在线状态信息每 30 秒更新一次。

## 已知限制

- 当 Xbox 主机处于**节能模式**时，无法通过 Home Assistant 唤醒。当 Xbox 关机后，它最终会自动进入节能模式。要通过 Home Assistant 实现远程唤醒，必须在电源选项中将主机设置为**睡眠模式**。请注意，与**关机（节能）模式**相比，此模式的能耗要高得多。更多详情，请参阅[关于电源模式的 Xbox 文档](https://support.xbox.com/en-US/help/hardware-network/power/learn-about-power-modes)。

## 故障排除

**Xbox** 集成依赖活动的互联网连接来与 **Xbox Network** 通信。如果遇到问题，请验证您的网络连接是否稳定。Xbox Network 服务本身也可能出现停机，这可能是意外情况或计划内维护所致。

在报告问题时，请启用[调试日志](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)。重启该集成。一旦问题再次出现，请再次停止调试日志。调试日志文件将自动下载。

## 移除集成

可以按照以下步骤移除此集成：

{% include integrations/remove_device_service.md %}
