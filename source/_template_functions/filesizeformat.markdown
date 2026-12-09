---
title: "将字节大小格式化为人类可读格式：filesizeformat"
function_name: "filesizeformat"
description: "将字节数格式化为人类可读的文件大小字符串，例如 1.2 MB。"
available_as:
  - filter
category: strings
return_type: string
limited: true
since: "0.7"
related_functions:
  - float
  - round
---

`filesizeformat` 过滤器可将字节数转换为人类可读的文件大小字符串，例如 `13.2 kB` 或 `4.1 MB`。它会自动选择合适的单位（字节、kB、MB、GB 以及更大单位）。默认使用十进制（SI）单位（1 kB = 1000 字节），但你可以通过 `binary` 参数切换为二进制单位（1 KiB = 1024 字节）。
当你显示来自 {% term sensors %} 的存储相关信息时，这很有用，例如磁盘占用、下载大小或内存消耗。例如，某个 {% term sensor %} 可能以字节为单位报告数值，你可以使用此过滤器在仪表盘卡片或通知中以更易读的格式显示它。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ 1234567890 | filesizeformat }}'
type: string
output: "1.2 GB"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
filesizeformat(
    value: int | float,
    binary: bool = False,
) -> str
```

### 函数参数

可以向此函数提供以下参数。

{% function_parameters %}
value:
  description: >
    要格式化为人类可读文件大小的字节数。
  required: true
  type: integer
binary:
  description: >
    如果为 `true`，则使用二进制单位（KiB、MiB、GiB），其中 1 KiB = 1024 字节。如果为 `false`（默认值），则使用十进制单位（kB、MB、GB），其中 1 kB = 1000 字节。
  required: false
  default: "false"
  type: boolean
{% endfunction_parameters %}

## 使用二进制单位

将 `binary` 设置为 `true`，以使用二进制（IEC）单位而不是十进制（SI）单位。

{% example %}
template: '{{ 1048576 | filesizeformat(binary=true) }}'
title: 以二进制文件大小显示
type: string
output: "1.0 MiB"
{% endexample %}

## 须知

- 默认使用十进制单位（1 kB = 1000 字节），而不是二进制单位。如需 KiB/MiB/GiB，请传入 `binary=true`。
- 输入必须是字节数。请先用 [`int`](/home-assistant/template-functions/int/) 或 [`float`](/home-assistant/template-functions/float/) 转换状态字符串。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 显示来自传感器的磁盘占用

将报告字节数的磁盘占用传感器值格式化为可读大小。

{% example %}
template: '{{ states("sensor.disk_used") | int | filesizeformat }}'
type: string
output: "42.3 GB"
{% endexample %}

### 在通知中显示下载大小

格式化文件大小，以便在通知消息中显示。

{% example %}
template: |
  {{
    "Update available: "
    ~ (states("sensor.update_size") | int | filesizeformat)
  }}
type: string
output: "Update available: 156.2 MB"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
