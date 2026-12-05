---
title: "播放铃声"
action: reolink.play_chime
domain: reolink
description: "在 Reolink Chime 上播放铃声。"
related_actions:
  - reolink.ptz_move
---

使用此动作在一个或多个 Reolink Chime 设备上播放铃声，例如在检测到移动时由自动化触发。

{% include actions/ui_header.md %}

要从自动化或脚本中播放铃声：

1. 进入 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Reolink: Play chime**。
6. 选择要播放铃声的 **Target chime** 和 **Ringtone**。
7. 选择 **Save**。

此动作不支持目标（target）。在用户界面中，系统不会提示您选择区域、设备、实体或标签，而是通过 **Target chime** 选项来选择 Chime。

### 用户界面中的选项

{% options_ui %}
Target chime:
  description: 要播放铃声的 Reolink Chime。
Ringtone:
  description: 要播放的铃声。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `reolink.play_chime`。一个基本示例如下：

{% example %}
action: |
  action: reolink.play_chime
  data:
    device_id:
      - 12a34b56c7d8ef9ghijklm0n1op2345q
    ringtone: operetta
{% endexample %}

这将在所选的 Reolink Chime 上播放 `operetta` 铃声。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: 要播放铃声的 Reolink Chime 的设备 ID 列表。
  required: true
  type: list
ringtone:
  description: "要播放的铃声。可选值之一：`citybird`、`originaltune`、`pianokey`、`loop`、`attraction`、`hophop`、`goodday`、`operetta`、`moonlight` 或 `waybackhome`。"
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- 此动作仅适用于 Reolink Chime 设备。其他 Reolink 设备不会显示为目标。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
