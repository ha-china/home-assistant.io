---
title: "播放声音"
action: icloud.play_sound
domain: icloud
description: "在 Apple 设备上播放丢失设备提示音。"
related_actions:
  - icloud.display_message
  - icloud.lost_device
  - icloud.update
---

**Apple iCloud: 播放声音**动作会在您的某台 Apple 设备上播放丢失设备提示音。

这对于查找放错位置的设备非常有用。即使设备被设置为**静音**或**勿扰模式**，设备也会响铃。

{% include actions/ui_header.md %}

要从自动化或脚本中播放声音：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Apple iCloud: 播放声音**。
6. 输入要响铃的设备的**账户**和**设备名称**。
7. 选择**保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Account:
  description: 设备所属的 Apple 账户用户名（电子邮件）。
  required: true
Device name:
  description: 要响铃的 Apple 设备的名称，即它在“查找”中显示的名称。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `icloud.play_sound`。一个基本示例如下所示：

{% example %}
action: |
  action: icloud.play_sound
  data:
    account: "steve@apple.com"
    device_name: "Bob's iPhone"
{% endexample %}

这会使指定的设备响铃。

### YAML 中的选项

{% options_yaml %}
account:
  description: >
    设备所属的 Apple 账户用户名（电子邮件）。
  required: true
  type: string
device_name:
  description: >
    要响铃的 Apple 设备的名称，即它在“查找”中显示的名称。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：按下按钮时让手机响铃

使用按钮辅助元素（helper），在您把手机放错在家里某处时让它响铃。

- **触发器**：状态改变
  - **实体**：Find my phone 辅助元素
- **动作**：Apple iCloud: 播放声音

{% details "YAML example for ringing a phone from a button" %}

{% example %}
automation: |
  alias: "Find my phone"
  triggers:
    - trigger: state
      entity_id: input_button.find_my_phone
  actions:
    - action: icloud.play_sound
      data:
        account: "steve@apple.com"
        device_name: "Bob's iPhone"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
