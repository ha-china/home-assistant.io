---
title: "获取设备时间"
action: neopool.get_device_time
domain: neopool
response: required
description: "读取控制器的实时时钟，并报告其与 Home Assistant 时间的偏差。"
related_actions:
  - neopool.set_device_time
---

使用此动作读取控制器实时时钟中的墙上时钟时间，并查看它与 Home Assistant 时间的偏差。调用此动作时会直接从控制器读取时钟，因此无论轮询间隔如何，偏差都是准确的。该动作会返回响应，且不会更改控制器。

{% include actions/ui_header.md %}

要在自动化或脚本中获取设备时间：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **NeoPool: Get device time**。
6. 可选择要读取的 **Device**。如果只有一个控制器，可以留空。
7. 在 **Response variable** 字段中，输入一个用于存储结果的名称，例如 `pool_time`。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Device:
  description: 要读取的 NeoPool 控制器。仅配置了一个控制器时为可选。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `neopool.get_device_time`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: neopool.get_device_time
  data:
    device_id: abc123device456
  response_variable: pool_time
{% endexample %}

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要读取的 NeoPool 控制器。仅配置了一个控制器时为可选。
  required: false
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

该动作返回以下字段：

- `device_time`：控制器时钟的时间，为 ISO 8601 时间戳。
- `ha_time`：读取时用于对比的 Home Assistant 时间，精确到整秒。
- `drift_seconds`：以秒为单位的差值，当控制器时间快于 Home Assistant 时为正值。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 保持控制器时钟同步

控制器的实时时钟会随时间产生偏差。此自动化不是每天固定覆盖时钟，而是每小时检查一次偏差，仅在超过您选择的阈值时才校正时钟。

{% details "YAML example for keeping the clock in sync" %}

{% example %}
automation: |
  alias: "NeoPool - keep the controller clock in sync"
  triggers:
    - trigger: time_pattern
      hours: "/1"
  actions:
    - action: neopool.get_device_time
      data:
        device_id: abc123device456
      response_variable: pool_time
    - if:
        - condition: template
          value_template: "{{ pool_time.drift_seconds | abs > 120 }}"
      then:
        - action: neopool.set_device_time
          data:
            device_id: abc123device456
{% endexample %}

{% enddetails %}

将 `abc123device456` 替换为您控制器的设备 ID。如果您只有一个 NeoPool 控制器，可以在两个动作中都省略 `device_id`。调高或调低模板中的 `120` 可以更改校正时钟前可容忍的偏差大小。

{% include actions/stuck.md %}

{% include actions/related.md %}
