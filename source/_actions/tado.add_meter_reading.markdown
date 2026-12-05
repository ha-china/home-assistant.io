---
title: "添加抄表读数"
action: tado.add_meter_reading
domain: tado
description: "向 Tado Energy IQ 添加抄表读数。"
related_actions:
  - tado.set_climate_timer
  - tado.set_water_heater_timer
  - tado.set_climate_temperature_offset
---

**Tado: 添加抄表读数**动作会将抄表读数发送到 Tado Energy IQ。借助 Energy IQ，您可以跟踪能耗并随时关注供暖费用。

一个常见用法是创建一个自动化，读取燃气或电表传感器，并按每日计划将数值提交给 Tado。

{% include actions/ui_header.md %}

要从自动化或脚本中添加抄表读数：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Tado: 添加抄表读数**。
6. 选择**配置条目**并输入**读数**。
7. 选择**保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Config entry:
  description: 要添加抄表读数的 Tado 配置条目。
  required: true
Reading:
  description: 以 m³ 或 kWh 为单位的抄表读数，不带小数。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `tado.add_meter_reading`。一个基本示例如下：

{% example %}
action: |
  action: tado.add_meter_reading
  data:
    config_entry: ef2e84b3dfc0aee85ed44ac8e8038ccf
    reading: 1234
{% endexample %}

要找到您的配置条目 ID，请先在用户界面中设置此动作，然后切换到 YAML 模式查看生成的值。

### YAML 中的选项

{% options_yaml %}
config_entry:
  description: >
    要添加抄表读数的 Tado 配置条目。
  required: true
  type: string
reading:
  description: >
    以 m³ 或 kWh 为单位的抄表读数，不带小数。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：每日提交抄表读数

每晚向 Tado Energy IQ 发送燃气表读数。

{% details "每日抄表读数的 YAML 示例" %}

{% example %}
automation: |
  alias: "Submit daily gas reading to Tado"
  triggers:
    - trigger: time
      at: "00:00:00"
  actions:
    - action: tado.add_meter_reading
      data:
        config_entry: ef2e84b3dfc0aee85ed44ac8e8038ccf
        reading: "{{ states('sensor.gas_consumption') | int }}"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
