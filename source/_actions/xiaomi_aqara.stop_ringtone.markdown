---
title: "停止铃声"
action: xiaomi_aqara.stop_ringtone
domain: xiaomi_aqara
description: "停止正在小米 Aqara 网关上播放的铃声。"
related_actions:
  - xiaomi_aqara.play_ringtone
  - xiaomi_aqara.add_device
  - xiaomi_aqara.remove_device
---

**Xiaomi Gateway (Aqara)：停止铃声**动作会立即停止正在小米 Aqara 网关上播放的铃声。

这适用于在声音自然结束之前将其静音，例如在您确认警报后停止警报声。

{% include actions/ui_header.md %}

要从自动化或脚本中停止铃声：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Xiaomi Gateway (Aqara)：停止铃声**。
6. 输入 **网关 MAC**。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Gateway MAC:
  description: 网关的 MAC 地址。当您只有一个网关时，会自动选中它。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `xiaomi_aqara.stop_ringtone`。一个基本示例如下：

{% example %}
action: |
  action: xiaomi_aqara.stop_ringtone
  data:
    gw_mac: aa:bb:cc:dd:ee:ff
{% endexample %}

### YAML 中的选项

{% options_yaml %}
gw_mac:
  description: 网关的 MAC 地址。当您只有一个网关时，会自动使用它。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
