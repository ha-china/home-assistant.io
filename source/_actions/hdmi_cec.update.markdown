---
title: "更新"
action: hdmi_cec.update
domain: hdmi_cec
description: "从总线更新 HDMI-CEC 设备的状态。"
related_actions:
  - hdmi_cec.power_on
  - hdmi_cec.standby
  - hdmi_cec.select_device
  - hdmi_cec.send_command
  - hdmi_cec.volume
---

**HDMI-CEC: Update** 动作通过轮询总线来刷新 HDMI-CEC 设备的状态。Home Assistant 会向每台设备询问其当前状态，例如它是处于开启还是待机状态，并更新与之匹配的实体。

当你想确保 Home Assistant 中的状态与设备实际所处的情况一致时，就可以使用它，例如在 Home Assistant 之外开启或关闭某些设备之后立即使用。

{% include actions/ui_header.md %}

要从自动化或脚本中刷新 HDMI-CEC 设备的状态：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你是新建自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时才会运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **HDMI-CEC: Update**。
6. 选择 **保存**。

此动作不支持目标。在界面中，系统不会提示你选择区域、设备、实体或标签。

### 界面中的选项

此动作在界面中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，将此动作引用为 `hdmi_cec.update`。一个基本示例如下：

{% example %}
action: |
  action: hdmi_cec.update
{% endexample %}

这会轮询总线并刷新所有 HDMI-CEC 设备的状态。

### YAML 中的选项

此动作在 YAML 中没有其他选项。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：每隔几分钟刷新设备状态

通过按固定计划轮询总线，让 HDMI-CEC 实体的状态保持最新。

- **触发器**：时间模式，每五分钟
- **动作**：HDMI-CEC: Update

{% details "YAML example for refreshing device states on a schedule" %}

{% example %}
automation: |
  alias: "Refresh HDMI-CEC states"
  triggers:
    - trigger: time_pattern
      minutes: "/5"
  actions:
    - action: hdmi_cec.update
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
