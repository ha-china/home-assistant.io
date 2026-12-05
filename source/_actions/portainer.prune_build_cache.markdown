---
title: 清理构建缓存
action: portainer.prune_build_cache
domain: portainer
description: "从 Portainer 端点中移除 Docker 构建缓存。"
related_actions:
  - portainer.prune_images
---

**清理构建缓存**动作会从 Portainer 端点中移除 Docker 构建缓存，以释放磁盘空间。默认情况下，所有未使用的构建缓存都会被移除。您可以将清理范围限制为悬空构建缓存，或限制为一定时间内未使用的构建缓存。

只有管理员才能使用此动作。

{% include actions/ui_header.md %}

要在自动化或脚本中清理构建缓存：

1. 进入 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择**创建**来新建一个。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Portainer: Prune build cache**。
6. 选择要清理构建缓存的**端点**。
7. 可选：关闭**全部**以仅清理悬空构建缓存，并设置构建缓存必须未使用的时长。
8. 选择**保存**。

此动作不支持目标。在用户界面中，您通过**端点**字段选择端点，而不是选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Endpoint:
  description: 要清理构建缓存的端点。
  required: true
All:
  description: 清理所有未使用的构建缓存。关闭此项以仅清理悬空构建缓存。默认开启。
  required: false
Until:
  description: 仅清理至少在此时间长度内未使用的构建缓存。从未使用过的构建缓存总是会被清理。如果未提供，则清理任何时间的构建缓存。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `portainer.prune_build_cache`：

{% example %}
action: |
  action: portainer.prune_build_cache
  data:
    device_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
    all: false
    until:
      hours: 24
{% endexample %}

### YAML 中的选项

{% options_yaml %}
device_id:
  description: 要清理构建缓存的端点设备的 ID。
  required: true
  type: string
all:
  description: 如果为 true（默认），清理所有未使用的构建缓存。如果为 false，仅清理悬空构建缓存。
  required: false
  default: true
  type: boolean
until:
  description: "仅清理至少在此时间长度内未使用的构建缓存，例如 `hours: 24`。从未使用过的构建缓存总是会被清理。如果未提供，则清理任何时间的构建缓存。"
  required: false
  type: map
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：每周清理构建缓存

此自动化会清理一周内未使用的构建缓存，这样您定期构建的镜像仍能快速构建。

- **触发器**：计划时间
- **动作**：Portainer: Prune build cache

{% details "YAML example for weekly build cache cleanup" %}

{% example %}
automation: |
  alias: "Weekly Portainer build cache cleanup"
  triggers:
    - trigger: time
      at: "03:00:00"
  conditions:
    - condition: time
      weekday:
        - sun
  actions:
    - action: portainer.prune_build_cache
      data:
        device_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
        until:
          hours: 168
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
