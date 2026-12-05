---
title: "获取键盘信息"
action: switchbot.get_keypad_info
domain: switchbot
description: "从 SwitchBot Keypad Vision 设备检索设置、固件和硬件版本以及凭据数量。"
---

使用此动作可从 SwitchBot Keypad Vision 或 Keypad Vision Pro 设备检索当前设置、固件和硬件版本以及汇总的凭据数量。

仅返回已存储凭据的数量，例如 PIN 码、NFC 卡和指纹的数量；不会暴露任何凭据值或生物识别数据。

此动作会将结果返回到响应变量中，你可以在同一自动化或脚本的后续步骤中使用该变量。

{% include actions/ui_header.md %}

要从自动化或脚本获取键盘信息：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化或脚本，或选择 **Create** 以开始新建一个。
3. 如果你正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中，搜索并选择 **SwitchBot Bluetooth: Get keypad information**。
6. 选择 **Device**。
7. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Device:
  description: 要从中获取信息的 Keypad Vision 设备。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `switchbot.get_keypad_info`。将结果存储在响应变量中，以便你可以在后续步骤中使用：

{% example %}
action: |
  action: switchbot.get_keypad_info
  data:
    device_id: c2d01328efd261f586e56d914e3af07e
  response_variable: keypad_info
{% endexample %}

这会从选定的 Keypad Vision 设备检索信息。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要从中获取信息的 Keypad Vision 设备的设备 ID。
  required: true
  type: string
{% endoptions_yaml %}

## 响应数据

响应包含一个 `basic_info` 映射和一个 `credential_counts` 映射。

`basic_info` 包含以下字段：

- `firmware`：固件版本。
- `hardware`：硬件版本。
- `support_fingerprint`：设备是否支持指纹凭据。
- `lock_button_enabled`：锁定按钮是否已启用。
- `backlight_enabled`：键盘背光是否已启用。
- `backlight_level`：键盘背光亮度级别。
- `prompt_tone_enabled`：提示音是否已启用。

`credential_counts` 包含每种类型已存储凭据的数量，例如 `pin`、`nfc`、`fingerprint`、`duress_pin` 和 `duress_fingerprint`。在 Keypad Vision Pro 设备上，它还包含 `face` 和 `palm_vein`。

响应的简化示例如下所示：

```yaml
basic_info:
  firmware: 2.4
  hardware: 22
  support_fingerprint: 1
  lock_button_enabled: true
  backlight_enabled: true
  backlight_level: 5
  prompt_tone_enabled: true
credential_counts:
  pin: 3
  nfc: 2
  fingerprint: 1
  duress_pin: 1
  duress_fingerprint: 0
```

## 须知

- 此动作适用于 SwitchBot Keypad Vision 和 Keypad Vision Pro 设备。
- 此动作仅按需调用；它不属于集成的定期轮询，以避免额外的蓝牙流量。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
