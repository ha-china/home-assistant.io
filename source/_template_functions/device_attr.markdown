---
title: "获取设备属性：device_attr"
function_name: "device_attr"
description: "返回设备中特定属性的值。"
available_as:
  - function
  - filter
category: device
return_type: any
limited: false
since: "2021.11"
related_functions:
  - is_device_attr
  - device_id
  - device_name
  - device_entities
---

`device_attr` 模板函数返回设备注册表中某个{% term device %}（设备）的特定属性的值。您可以传入设备 ID 或{% term entity %}（实体）ID，以及要检索的属性名称。如果设备或属性不存在，则返回 `None`。

当您需要通过实体状态或属性无法获取的设备级信息时，这非常有用。例如，您可能想检查设备的制造商、型号、软件版本或序列号。您可以用它来跟踪哪些设备需要固件更新、构建硬件清单，或在支持请求通知中包含型号信息。常见的属性名称包括 `manufacturer`、`model`、`sw_version`、`hw_version`、`serial_number` 和 `identifiers`。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ device_attr("a1b2c3d4e5f6a1b2c3d4e5f6", "manufacturer") }}'
type: string
output: "Philips"

---
filter: '{{ "a1b2c3d4e5f6a1b2c3d4e5f6" | device_attr("manufacturer") }}'
type: string
output: "Philips"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
device_attr(
    device_or_entity_id: str,
    attr_name: str,
) -> Any
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
device_or_entity_id:
  description: >
    要查找的设备 ID 或实体 ID。使用实体 ID 时，该函数会先解析实体所属的设备。
  required: true
  type: string
attr_name:
  description: >
    要检索的设备属性名称。常见属性包括 `manufacturer`、`model`、`sw_version`、`hw_version`、`serial_number` 和 `identifiers`。
  required: true
  type: string
{% endfunction_parameters %}

{% tip %}

设备属性存储在设备注册表中，与实体状态属性是分开的。您可以转到 {% my integrations title="**Settings** > **Devices & services**" %}，选择 **Devices**，然后选择一个设备，查看常用的设备信息，例如制造商、型号、软件版本、硬件版本和序列号。并非所有设备注册表属性都会显示在用户界面中。

{% endtip %}

## 了解更多

- 当设备或属性不存在时返回 `None`，因此可以与 [`| default(value)`](/home-assistant/template-functions/default/) 链接使用以提供显示回退值。
- 设备 ID 或实体 ID 必须是文本。如果为 `None`，模板将失败并报错 **Must provide a device or entity ID**。当您嵌套两次调用时可能会发生这种情况，例如 `device_attr(device_attr(device_id, "via_device_id"), "name")`。如果内部调用返回 `None`，外部调用就会失败。
- 这是从设备注册表读取的，而不是从实体状态读取。像 `manufacturer` 和 `sw_version` 这样的属性存放在这里，而不是在 [`state_attr`](/home-assistant/template-functions/state_attr/) 中。
- 接受设备 ID 或实体 ID。当给定实体 ID 时，它会先解析为对应的设备。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 通过实体 ID 获取设备的型号

您可以直接传入实体 ID。该函数会自动解析实体背后的设备。

{% example %}
template: '{{ device_attr("light.living_room", "model") }}'
type: string
output: "LCA001"
{% endexample %}

### 检查设备的固件版本

读取软件版本以查看设备是否为最新版本。

{% example %}
template: '{{ device_attr("a1b2c3d4e5f6a1b2c3d4e5f6", "sw_version") }}'
type: string
output: "1.104.2"
{% endexample %}

### 在通知中包含设备信息

当设备离线时，发送包含制造商和型号的{% term notification %}（通知）。

{% example %}
action: |
  action:
    - action: notify.mobile
      data:
        message: >
          {{ device_name("sensor.garage_door_battery") }} is offline.
          Device:
          {{ device_attr("sensor.garage_door_battery", "manufacturer") }}
          {{ device_attr("sensor.garage_door_battery", "model") }}
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
