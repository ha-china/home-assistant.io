---
title: "更新记录"
action: route53.update_records
domain: route53
description: "使用您当前的公网 IP 地址更新您的 AWS Route53 DNS 记录。"
---

**AWS Route53: 更新记录**动作会立即使用您当前的公网 IP 地址更新您的 AWS Route53 DNS 记录。该集成本身每小时会自动更新一次记录，因此当您想立即应用更改而不必等待下一次计划运行时，可以使用此动作。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create** 开始创建新的。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **AWS Route53: Update records**。
6. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域（area）、设备、实体或标签。

### 用户界面中的选项

此动作在用户界面中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `route53.update_records`：

{% example %}
action: |
  action: route53.update_records
{% endexample %}

这将使用您当前的公网 IP 地址更新您的 Route53 DNS 记录。

### YAML 中的选项

此动作在 YAML 中没有其他选项。

## 了解更多

- 该集成每小时会自动更新一次您的记录。此动作让您可以按需触发更新。
- 此动作会更新您为该集成配置的记录。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：当您的公网 IP 变化时更新记录

如果您使用传感器跟踪您的公网 IP 地址，则可以在该地址变化时立即更新您的 Route53 记录。

- **触发器**：状态改变
  - **实体**：公网 IP 传感器
- **动作**：AWS Route53: Update records

{% details "YAML example for updating records when your public IP changes" %}

{% example %}
automation: |
  alias: "Update Route53 records on IP change"
  triggers:
    - trigger: state
      entity_id: sensor.public_ip
  actions:
    - action: route53.update_records
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
