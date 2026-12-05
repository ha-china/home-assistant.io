---
title: "获取 Shelly KVS 值"
action: shelly.get_kvs_value
domain: shelly
response: required
description: "从 Shelly 设备的键值存储（Key-Value Storage）中读取一个值。"
related_actions:
  - shelly.set_kvs_value
---

使用此动作从 Shelly 设备的键值存储（KVS）中读取一个值。KVS 是设备上的一个小型存储空间，Shelly 脚本在其中保存值。一个常见用途是将设备脚本计算出的值（例如某个测量值）提取到 Home Assistant 中。该值可以是文本、数字、布尔值、空值、映射或列表。

{% include actions/ui_header.md %}

要在自动化或脚本中获取 KVS 值：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Shelly: Get Shelly KVS value**。
6. 将 **Device** 设置为 Shelly 设备，将 **Key** 设置为要读取的值的名称。
7. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Device:
  description: 要从中读取值的 Shelly 设备。
Key:
  description: 要读取的键的名称。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `shelly.get_kvs_value`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: shelly.get_kvs_value
  data:
    device_id: e4c0e031f68a8fbe08c50eda5e189a70
    key: "my_temperature_value"
  response_variable: kvs
{% endexample %}

### YAML 中的选项

{% options_yaml %}
device_id:
  description: 要从中读取值的 Shelly 设备。
  required: true
  type: string
key:
  description: 要读取的键的名称。
  required: true
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

此动作在 `value` 字段中返回存储的值。该值可以是文本、数字、布尔值、空值、映射或列表，具体取决于设备脚本存储的内容。

## 示例：从 KVS 值创建传感器

此示例创建一个模板传感器，每 10 分钟从 KVS 键 `my_temperature_value` 读取一次温度值。

```yaml
# Example configuration.yaml entry
template:
  - triggers:
      - trigger: time_pattern
        minutes: "/10"
    actions:
      - action: shelly.get_kvs_value
        data:
          device_id: e4c0e031f68a8fbe08c50eda5e189a70
          key: "my_temperature_value"
        response_variable: temperature_variable
    sensor:
      - name: "My temperature"
        state: "{{ temperature_variable.value }}"
        unit_of_measurement: "°C"
        device_class: temperature
```

## 小贴士

- KVS 动作仅适用于非休眠的 Shelly 第 2 代及更新设备。

{% include actions/stuck.md %}

{% include actions/related.md %}
