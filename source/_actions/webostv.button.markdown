---
title: "按钮"
action: webostv.button
domain: webostv
description: "模拟按下 LG webOS 电视遥控器上的按钮。"
related_actions:
  - webostv.command
  - webostv.select_sound_output
---

使用此动作可以模拟按下 LG webOS 电视遥控器上的按钮。当您想通过自动化或脚本操作屏幕上的菜单时，这非常方便，例如打开主菜单或使用方向键移动选择。

{% include actions/ui_header.md %}

在自动化或脚本中按下按钮：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **LG webOS TV: Button**。
6. 在 **Entity** 中，选择您要控制的电视。
7. 设置您要按下的 **Button**。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Button:
  description: "要按下的按钮名称。已知值包括：LEFT、RIGHT、DOWN、UP、HOME、MENU、BACK、ENTER、DASH、INFO、ASTERISK、CC、EXIT、MUTE、RED、GREEN、BLUE、YELLOW、VOLUMEUP、VOLUMEDOWN、CHANNELUP、CHANNELDOWN、PLAY、PAUSE、NETFLIX、GUIDE、AMAZON 以及 0 到 9。您的电视支持的其他按钮也可能有效。"
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `webostv.button`。一个基本示例如下：

{% example %}
action: |
  action: webostv.button
  target:
    entity_id: media_player.lg_webos_tv
  data:
    button: "HOME"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
button:
  description: "要按下的按钮名称。已知值包括：LEFT、RIGHT、DOWN、UP、HOME、MENU、BACK、ENTER、DASH、INFO、ASTERISK、CC、EXIT、MUTE、RED、GREEN、BLUE、YELLOW、VOLUMEUP、VOLUMEDOWN、CHANNELUP、CHANNELDOWN、PLAY、PAUSE、NETFLIX、GUIDE、AMAZON 以及 0 到 9。您的电视支持的其他按钮也可能有效。"
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="media_player" entity_type="LG webOS TV" %}

在用户界面中，此动作使用 **Entity** 字段而不是目标。在那里，您可以选择一台电视。要使用设备、区域、楼层或标签作为目标，请选择动作上的三点菜单 {% icon "mdi:dots-vertical" %}，然后选择 **Edit in YAML**。

## 了解更多

- 按钮名称与电视遥控器上的按键相对应。上面的列表涵盖了常见的按钮，但您的电视可能也接受其他按钮名称。
- 要向电视发送通用命令而不是按下按钮，请使用 [Command](/home-assistant/actions/webostv.command/) 动作。

{% include actions/stuck.md %}

{% include actions/related.md %}
