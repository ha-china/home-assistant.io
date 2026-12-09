---
title: "设置设备时间"
action: neopool.set_device_time
domain: neopool
description: "将当前的 Home Assistant 时间写入控制器的实时时钟。"
related_actions:
  - neopool.get_device_time
---

使用此动作将当前的 Home Assistant 时间写入控制器的实时时钟。用于校正时钟出现偏差的控制器。

此动作需要 Home Assistant 管理员账户。

{% include actions/ui_header.md %}

要在自动化或脚本中设置设备时间：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **NeoPool: Set device time**。
6. 可选择要更新的 **设备**。如果只有一个控制器，可以留空。
7. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Device:
  description: 要更新的 NeoPool 控制器。仅配置了一个控制器时为可选。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `neopool.set_device_time`。基本示例如下：

{% example %}
action: |
  action: neopool.set_device_time
  data:
    device_id: abc123device456
{% endexample %}

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要更新的 NeoPool 控制器。仅配置了一个控制器时为可选。
  required: false
  type: string
{% endoptions_yaml %}

## 了解更多

- 每次写入都会损耗控制器的内存，其写入次数是有限的。仅在时钟确实出现偏差时才设置时间，而不要按固定计划执行。
- 要决定何时校正时钟，请使用 [获取设备时间](/home-assistant/actions/neopool.get_device_time/) 动作先读取偏差，只有当偏差超过您选择的阈值时才设置时间。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 保持控制器时钟同步

控制器的实时时钟会随时间产生偏差。与其每天固定覆盖，此自动化每小时检查一次偏差，只有当偏差超过您选择的阈值时才校正时钟。这也避免了对控制器内存的不必要写入。

{% details "保持时钟同步的 YAML 示例" %}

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

将 `abc123device456` 替换为您控制器的设备 ID。如果您只有一个 NeoPool 控制器，可以在两个动作中都省略 `device_id`。调高或调低模板中的 `120` 可以更改时钟被校正前您能容忍的偏差大小。

{% include actions/stuck.md %}

{% include actions/related.md %}
