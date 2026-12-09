---
title: "学习 sendevent"
action: androidtv.learn_sendevent
domain: androidtv
description: "将遥控器按键操作转换为更快的 ADB sendevent 命令。"
related_actions:
  - androidtv.adb_command
---

使用此动作（action）学习遥控器上某个按键对应的 `sendevent` 命令。通过 ADB 发送 `UP`、`DOWN` 和 `HOME` 等按键命令可能很慢，因为其背后的 Android `input` 命令本身就很慢。Android 的 `sendevent` 命令更快，但它是特定于设备的。此动作会学习匹配的 `sendevent` 命令，以便你可以在 [ADB 命令](/home-assistant/actions/androidtv.adb_command/)动作中重复使用它。

{% include actions/ui_header.md %}

要从自动化（automation）或脚本（script）中学习命令：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择你要控制的设备。在 **By target** 下（参见[目标（Targets）](#targets)），选择你要控制的 Android 或 Fire TV 设备。
6. 从该目标显示的动作中，选择 **Learn sendevent**。
7. 选择 **Save**。

### 界面中的选项

此动作在界面中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `androidtv.learn_sendevent`。一个基本示例如下：

{% example %}
action: |
  action: androidtv.learn_sendevent
  target:
    entity_id: media_player.fire_tv_living_room
{% endexample %}

运行此动作后，请在 8 秒内按下遥控器上的单个按键。

{% include actions/targets.md domain="media_player" %}

## 注意事项

- 运行此动作后，请在 8 秒内按下遥控器上的单个按键。
- 8 秒后，会出现一条通知，显示你可以通过 [ADB 命令](/home-assistant/actions/androidtv.adb_command/)动作发送的等效命令。相同的命令会存储在媒体播放器实体（entity）的 `adb_response` 属性中，并以 info 级别记录日志。
- 将缓慢的 `command: UP` 替换为学习到的 `sendevent` 命令，以使遥控操作响应更快。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
