---
title: 重新创建容器
action: portainer.recreate_container
domain: portainer
description: "在 Portainer 端点上重新创建一个容器。"
related_actions:
  - portainer.prune_images
---

**Portainer: 重新创建容器**动作会在 Portainer 端点上重新创建一个容器。这比重启更具破坏性，因为容器会被停止、移除，然后使用相同的配置重新创建。您可以选择先拉取镜像，以将容器更新到最新版本。

{% caution %}
重新创建容器会停止它、移除它，然后重新创建它。任何未存储在卷（volume）或绑定挂载（bind mount）中的数据都将丢失。请谨慎使用此动作。
{% endcaution %}

{% include actions/ui_header.md %}

要从自动化或脚本中重新创建容器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择**创建**以新建一个。
3. 如果您正在设置新的自动化，请在**当…时**部分添加触发器。脚本不需要触发器。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Portainer: 重新创建容器**。
6. 选择要重新创建的**容器**。
7. 可选：设置超时时间，以及是否先拉取镜像。
8. 选择**保存**。

此动作不支持目标。在用户界面中，您通过**容器**字段选择容器，而不是选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Container:
  description: 要重新创建的容器。
  required: true
Timeout:
  description: 在强制终止容器之前等待其停止的时间。如果未提供，将使用默认值 5 分钟。
  required: false
Pull image:
  description: 在重新创建容器之前拉取镜像。这可用于将容器更新到镜像的最新版本。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `portainer.recreate_container`：

{% example %}
action: |
  action: portainer.recreate_container
  data:
    container_device_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
    pull_image: true
{% endexample %}

### YAML 中的选项

{% options_yaml %}
container_device_id:
  description: 要重新创建的容器设备的 ID。
  required: true
  type: string
timeout:
  description: "在强制终止容器之前等待其停止的时间，例如 `minutes: 5`。如果未提供，将使用默认值 5 分钟。"
  required: false
  type: map
pull_image:
  description: 是否在重新创建容器之前拉取镜像。这可用于将容器更新到镜像的最新版本。
  required: false
  default: false
  type: boolean
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：将容器更新到最新镜像

此自动化会重新创建一个容器并先拉取最新镜像，使正在运行的容器获取新版本。

- **触发器**：时间
  - **在时间**：`04:30`
- **动作**：Portainer: 重新创建容器

{% details "YAML example for updating a container to the latest image" %}

{% example %}
automation: |
  alias: "Update Portainer container to latest image"
  triggers:
    - trigger: time
      at: "04:30:00"
  actions:
    - action: portainer.recreate_container
      data:
        container_device_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
        pull_image: true
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
