---
title: 清理未使用的镜像
action: portainer.prune_images
domain: portainer
description: "从 Portainer 端点中移除未使用的镜像。"
related_actions:
  - portainer.prune_build_cache
  - portainer.recreate_container
---

**Portainer: 清理未使用的镜像**动作会从 Portainer 端点中移除未使用的镜像，以释放磁盘空间。您可以将清理范围限制为至少在一段时间内未使用的镜像，或仅清理悬空（dangling）镜像。

只有管理员才能运行此动作。

{% include actions/ui_header.md %}

要在自动化或脚本中清理镜像：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择**创建**以新建一个。
3. 如果您正在设置新的自动化，请在**当（When）**部分添加触发器。脚本不需要触发器。
4. 在**然后执行（Then do）**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Portainer: 清理未使用的镜像**。
6. 选择要清理镜像的**端点（Endpoint）**。
7. 可选：设置保留多久之前的镜像，以及是否仅清理悬空镜像。
8. 选择**保存**。

此动作不支持目标。在 UI 中，您通过**端点（Endpoint）**字段选择端点，而不是选择区域、设备、实体或标签。

### UI 中的选项

{% options_ui %}
Endpoint:
  description: 要清理镜像的端点。
  required: true
Until:
  description: 仅清理至少在此时间长度内未使用的镜像。如果未提供，则清理所有未使用的镜像。
  required: false
Dangling:
  description: 仅清理悬空镜像。未设置时，将清理所有未使用的镜像。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `portainer.prune_images`：

{% example %}
action: |
  action: portainer.prune_images
  data:
    device_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
    until:
      hours: 24
    dangling: true
{% endexample %}

### YAML 中的选项

{% options_yaml %}
device_id:
  description: 要清理镜像的端点设备的 ID。
  required: true
  type: string
until:
  description: "仅清理至少在此时间长度内未使用的镜像，例如 `hours: 24`。如果未提供，则清理所有未使用的镜像。"
  required: false
  type: map
dangling:
  description: 如果为 true，则仅清理悬空镜像。未设置时，将清理所有未使用的镜像。
  required: false
  default: false
  type: boolean
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：每周清理镜像

此自动化会清理超过一周未使用的镜像，保持 Docker 主机整洁，同时不会删除您仍在使用的镜像。

- **触发器**：时间
  - **时间**：`03:00`
- **条件**：时间
  - **星期几**：星期日
- **动作**：Portainer: 清理未使用的镜像

{% details "每周镜像清理的 YAML 示例" %}

{% example %}
automation: |
  alias: "Weekly Portainer image cleanup"
  triggers:
    - trigger: time
      at: "03:00:00"
  conditions:
    - condition: time
      weekday:
        - sun
  actions:
    - action: portainer.prune_images
      data:
        device_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
        until:
          hours: 168
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
