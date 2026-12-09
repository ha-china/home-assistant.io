---
title: "测试设备属性：is_device_attr"
function_name: "is_device_attr"
description: "测试设备的特定属性是否具有给定的值。"
available_as:
  - function
  - test
category: device
return_type: boolean
limited: false
since: "2021.11"
related_functions:
  - device_attr
  - device_id
  - device_name
  - device_entities
---

`is_device_attr` 模板函数用于检查 {% term device %} 的特定属性是否与给定的值匹配。它返回 `true` 或 `false`。这是设备层面的 [`is_state_attr`](/home-assistant/template-functions/is_state_attr/) 等价函数，使用的是设备注册表而不是实体状态。

当你希望根据设备属性在 {% term automations %} 或 {% term templates %} 中做出决策时，这个函数非常有用。例如，你可以检查某个设备是否由特定制造商生产、运行的是否是某个特定的固件版本，或者是否属于某个特定型号。你可以用它根据硬件厂商应用不同的逻辑，或者在设备更新后其软件版本与预期值不匹配时触发警报。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ is_device_attr("a1b2c3d4e5f6a1b2c3d4e5f6", "manufacturer", "Philips") }}'
type: boolean
output: "true"

---
test: |
  {% if "a1b2c3d4e5f6a1b2c3d4e5f6" is is_device_attr("manufacturer", "Philips") %}
    This is a Philips device!
  {% endif %}
type: string
output: "This is a Philips device!"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
is_device_attr(
    device_or_entity_id: str,
    attr_name: str,
    attr_value: Any,
) -> bool
```

### 函数参数

可以向此函数提供以下参数。

{% function_parameters %}
device_or_entity_id:
  description: >
    要检查的设备 ID 或实体 ID。使用实体 ID 时，函数会先解析该实体所属的设备。
  required: true
  type: string
attr_name:
  description: >
    要测试的设备属性名称。常见属性包括 `manufacturer`、`model`、`sw_version`、`hw_version` 和 `serial_number`。
  required: true
  type: string
attr_value:
  description: 要与该属性进行比较的值。
  required: true
  type: any
{% endfunction_parameters %}

## 须知

- 当设备或属性不存在时，返回 `false`（而不是错误）。
- 设备 ID 或实体 ID 必须是文本。如果它是 `None`，模板将失败并报错 **Must provide a device or entity ID**。
- 字符串比较区分大小写。`is_device_attr(id, "manufacturer", "philips")` 不会匹配 `"Philips"`。
- 接受设备 ID 或实体 ID。使用实体 ID 时，会先解析出设备。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 检查设备是否为特定型号

验证设备是否与预期型号匹配，例如在自动化中应用针对特定型号的逻辑。

{% example %}
template: '{{ is_device_attr("light.living_room", "model", "LCA001") }}'
type: boolean
output: "true"
{% endexample %}

### 在自动化条件中使用

仅当设备来自特定制造商时，才运行 {% term automation %} 的其余部分。

{% example %}
automation: |
  condition:
    - condition: template
      value_template: >
        {{ is_device_attr("sensor.front_door", "manufacturer", "Aqara") }}
{% endexample %}

### 检查某个区域内各设备的固件版本

结合 [`area_devices`](/home-assistant/template-functions/area_devices/) 找出某个区域内运行特定固件版本的设备。

{% example %}
template: |
  {% for dev_id in area_devices("Living Room") %}
    {% if is_device_attr(dev_id, "sw_version", "1.104.2") %}
      {{ device_name(dev_id) }}
    {% endif %}
  {% endfor %}
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
