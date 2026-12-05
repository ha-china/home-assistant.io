---
title: 移除隐私区域
action: unifiprotect.remove_privacy_zone
domain: unifiprotect
description: "从 UniFi Protect 摄像头中移除一个隐私区域。"
---

通过此动作，您可以从 UniFi Protect 摄像头中移除一个隐私区域。隐私区域会遮挡摄像头画面的一部分，此动作可按名称删除其中一个。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建**来新建一个。
3. 如果您正在设置新的自动化，请在**当**部分添加一个触发器。脚本不需要触发器。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **UniFi Protect: Remove privacy zone**。
6. 在**摄像头**字段中，选择您要修改的摄像头。
7. 在**隐私区域**字段中，输入要移除的区域名称。
8. 选择**保存**。

### UI 中的选项

{% options_ui %}
Camera:
  description: 您要从中移除隐私区域的摄像头。
Privacy zone:
  description: 要移除的隐私区域的名称。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `unifiprotect.remove_privacy_zone`。一个基本示例如下：

{% example %}
action: |
  action: unifiprotect.remove_privacy_zone
  data:
    device_id: 1234567890abcdef1234567890abcdef
    name: "Neighbor window"
{% endexample %}

这将从所选摄像头中移除名为 "Neighbor window" 的隐私区域。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: 您要从中移除隐私区域的摄像头的 ID。
  required: true
  type: string
name:
  description: 要移除的隐私区域的名称。必须与区域名称完全一致。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- 区域名称必须完全匹配。如果摄像头上不存在该名称的区域，此动作将报告错误。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：离开家时清除隐私区域

移除一个隐私区域，以便在您外出时摄像头可以看到您的车道。

- **触发器**：状态改变
  - **实体**：Alex person
  - **到**：Away
- **动作**：UniFi Protect: Remove privacy zone

{% details "YAML example for removing a privacy zone when away" %}

{% example %}
automation: |
  alias: "Clear driveway privacy zone when away"
  triggers:
    - trigger: state
      entity_id: person.alex
      to: "not_home"
  actions:
    - action: unifiprotect.remove_privacy_zone
      data:
        device_id: 1234567890abcdef1234567890abcdef
        name: "Driveway"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
