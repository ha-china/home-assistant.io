---
description: 将 DirecTV 接收器集成到 Home Assistant 的说明。
ha_release: 0.25
ha_domain: directv
---

**DirecTV** {% term integration %} 集成允许您控制 [DirecTV](https://www.directv.com) 接收器及其客户端设备。

## 前提条件

为了与 Home Assistant 正确集成，您的 DirecTV 设备设置应允许“外部访问”（External Access）。

这可以通过以下设置路径完成：**Menu**（菜单）> **Settings & Help**（设置与帮助）> **Settings**（设置）> **Whole Home**（全屋）> **External Device**（外部设备）：

- External Access（外部访问）：Allow（允许）
- Current Program（当前节目）：Allow（允许）
- Recordings（录像）：Allow（允许）

{% include integrations/config_flow.md %}

## 遥控器

DirecTV 遥控器平台允许您向 DirecTV 接收器发送遥控器按键。当配置了 DirecTV 接收器后，它会自动设置。

### 在自动化中切换频道

要切换 DirecTV 接收器上的频道，请使用[**播放指定媒体**](/home-assistant/actions/media_player.play_media/)动作，并选择 DirecTV 媒体播放器作为目标。将频道号填写为**媒体内容 ID**（Media content ID），并使用 `channel` 作为**媒体内容类型**（Media content type）。

### 在自动化中发送遥控命令

要向 DirecTV 接收器发送遥控器按键命令，请使用[**发送遥控命令**](/home-assistant/actions/remote.send_command/)动作，并选择 DirecTV 遥控器作为目标。

一个按下多个按钮的典型动作如下所示：

```yaml
action: remote.send_command
target:
  entity_id: remote.directv_receiver
data:
  command:
    - left
    - left
    - menu
    - select
```

可用的命令取决于您的 DirecTV 接收器。支持的命令包括：

- `power`
- `poweron`
- `poweroff`
- `format`
- `pause`
- `rew`
- `replay`
- `stop`
- `advance`
- `ffwd`
- `record`
- `play`
- `guide`
- `active`
- `list`
- `exit`
- `back`
- `menu`
- `info`
- `up`
- `down`
- `left`
- `right`
- `select`
- `red`
- `green`
- `yellow`
- `blue`
- `chanup`
- `chandown`
- `prev`
- `0`
- `1`
- `2`
- `3`
- `4`
- `5`
- `6`
- `7`
- `8`
- `9`
- `dash`
- `enter`
