---
title: "播放铃声"
action: xiaomi_aqara.play_ringtone
domain: xiaomi_aqara
description: "在小米 Aqara 网关上播放指定的铃声。"
related_actions:
  - xiaomi_aqara.stop_ringtone
  - xiaomi_aqara.add_device
  - xiaomi_aqara.remove_device
---

**Xiaomi Gateway (Aqara): 播放铃声**动作可在小米 Aqara 网关上播放指定的铃声。

这可用于将网关变成门铃或警报器，例如在有人按下按钮时播放提示音，或在门打开时播放警报声。

网关固件版本必须不低于 `1.4.1_145`。

{% include actions/ui_header.md %}

要从自动化或脚本中播放铃声：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Xiaomi Gateway (Aqara): 播放铃声**。
6. 输入 **网关 MAC** 和 **铃声 ID**，并可选择输入 **铃声音量**。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Gateway MAC:
  description: 网关的 MAC 地址。如果您只有一个网关，则会自动选中它。
  required: true
Ringtone ID:
  description: "要播放的铃声 ID。请参阅[可用的铃声 ID](#available-ringtone-ids)。"
  required: true
Ringtone volume:
  description: 播放铃声的音量，以百分比表示。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `xiaomi_aqara.play_ringtone`。一个基本示例如下：

{% example %}
action: |
  action: xiaomi_aqara.play_ringtone
  data:
    gw_mac: aa:bb:cc:dd:ee:ff
    ringtone_id: 8
    ringtone_vol: 8
{% endexample %}

### YAML 中的选项

{% options_yaml %}
gw_mac:
  description: 网关的 MAC 地址。如果您只有一个网关，则会自动使用它。
  required: true
  type: string
ringtone_id:
  description: "要播放的铃声 ID。请参阅[可用的铃声 ID](#available-ringtone-ids)。"
  required: true
  type: integer
ringtone_vol:
  description: 播放铃声的音量，以百分比表示。
  required: false
  type: integer
{% endoptions_yaml %}

### 可用的铃声 ID

- 警报声
  - 0: 警车 1
  - 1: 警车 2
  - 2: 事故
  - 3: 倒计时
  - 4: 鬼魂
  - 5: 狙击步枪
  - 6: 战斗
  - 7: 空袭
  - 8: 狗叫
- 门铃
  - 10: 门铃
  - 11: 敲门声
  - 12: 娱乐
  - 13: 闹钟
- 闹钟
  - 20: MiMix
  - 21: Enthusiastic
  - 22: GuitarClassic
  - 23: IceWorldPiano
  - 24: LeisureTime
  - 25: ChildHood
  - 26: MorningStreamLiet
  - 27: MusicBox
  - 28: Orange
  - 29: Thinker
- 通过 Mi Home 应用上传的自定义铃声，从 10001 开始

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 按住按钮时播放铃声

此示例在按住第一代圆形按钮时播放狗叫声。

{% example %}
automation: |
  triggers:
    - trigger: event
      event_type: xiaomi_aqara.click
      event_data:
        entity_id: binary_sensor.switch_158d000xxxxxc2
        click_type: long_click_press
  actions:
    - action: xiaomi_aqara.play_ringtone
      data:
        gw_mac: aa:bb:cc:dd:ee:ff
        ringtone_id: 8
        ringtone_vol: 8
{% endexample %}

{% include actions/stuck.md %}

{% include actions/related.md %}
