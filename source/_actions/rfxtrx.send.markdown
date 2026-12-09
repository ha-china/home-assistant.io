---
title: "发送"
action: rfxtrx.send
domain: rfxtrx
description: "通过 RFXtrx 设备以无线电方式发送原始事件。"
---

使用此动作通过无线电发送原始事件，例如模拟按钮按下，或控制一个未自动添加到 Home Assistant 的设备。

{% include actions/ui_header.md %}

要从自动化或脚本中发送原始事件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **RFXCOM RFXtrx: 发送**。
6. 以十六进制字符串的形式输入 **事件**。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Event:
  description: 要发送的十六进制字符串，例如 0b1111e003af16aa10000060。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `rfxtrx.send`：

{% example %}
action: |
  action: rfxtrx.send
  data:
    event: "0b1111e003af16aa10000060"
{% endexample %}

这会通过无线电发送原始事件，从而模拟按钮被按下。

### YAML 中的选项

{% options_yaml %}
event:
  description: 要发送的十六进制字符串，例如 0b1111e003af16aa10000060。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- 要生成开关和灯具的事件代码，请参阅 RFXCOM RFXtrx 集成页面上的[生成代码](/home-assistant/integrations/rfxtrx/#generate-codes)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：控制未添加到 Home Assistant 的设备

当太阳落山时，发送一个原始事件来打开一个 Home Assistant 不直接控制的设备，例如一个较旧的遥控插座。

- **触发器**：日落
- **动作**：RFXCOM RFXtrx: 发送
  - **事件**：`0b1111e003af16aa10000060`

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Switch on the porch light at sunset"
    triggers:
      - trigger: sun.sunset
    actions:
      - action: rfxtrx.send
        data:
          event: "0b1111e003af16aa10000060"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
