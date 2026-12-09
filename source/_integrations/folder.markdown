---
description: 关于如何在 Home Assistant 中监控文件夹大小和内容的说明。
ha_release: 0.64
ha_domain: folder
---

**文件夹**（Folder） {% term integration %} 会监控运行 Home Assistant 的系统上的文件夹。它会创建一个传感器，用于显示该文件夹中文件的总大小，因此例如可以在备份或录制文件夹变得过大时收到通知。

您可以多次添加同一个文件夹，每次使用不同的筛选器。例如，您可以在跟踪文件夹中所有文件总大小的同时，仅跟踪视频文件的大小。

## 前提条件

您要监控的文件夹必须位于 Home Assistant 允许访问的文件夹列表中。配置文件夹内的 `www` 文件夹和您的媒体文件夹默认允许访问。对于任何其他文件夹，请将其添加到 [`allowlist_external_dirs`](/home-assistant/integrations/homeassistant/#allowlist_external_dirs)，并在添加集成之前重启 Home Assistant。

{% include integrations/config_flow.md %}

{% configuration_basic %}
文件夹路径:
  description: "要监控的文件夹的完整路径，从根目录开始。例如，`/config` 或 `/media/recordings`。"
筛选器:
  description: "仅统计与此模式匹配的文件。例如，`*.txt` 仅统计文本文件。该筛选器使用 [Unix shell 风格通配符](https://docs.python.org/3/library/glob.html)。默认值为 `*`，它会统计所有文件，但名称以点（`.`）开头的隐藏文件除外。"
{% endconfiguration_basic %}

## 配置选项

添加集成后，您可以更改筛选器。要更改它，请转到 {% my integrations title="**Settings** > **Devices & services**" %}，选择 **文件夹**，然后选择文件夹旁边的齿轮 {% icon "mdi:cog-outline" %}。

{% configuration_basic %}
筛选器:
  description: "仅统计与此模式匹配的文件。例如，`*.txt` 仅统计文本文件。默认值为 `*`，它会统计所有文件，但名称以点（`.`）开头的隐藏文件除外。"
{% endconfiguration_basic %}

## 支持的功能

您添加的每个文件夹都会显示为以该文件夹命名的服务。例如，`/media/recordings` 会显示为 **recordings**。

### 传感器

- **大小**：该传感器以文件夹命名，并显示该文件夹中与筛选器匹配的文件的总大小，单位为兆字节（MB）。

该传感器还具有以下属性：

- **路径**：受监控文件夹的路径。
- **筛选器**：所应用的筛选器。
- **文件数**：与筛选器匹配的文件数量。
- **字节数**：匹配文件的总大小，单位为字节。
- **文件列表**：匹配文件的路径列表。

## 数据更新

该集成每分钟检查一次文件夹。

## 已知限制

- 该集成不会自动查看子文件夹内部。仅当筛选器指向子文件夹中的文件时，才会包含这些文件，例如 `recordings/*.mp4`。与筛选器匹配的子文件夹会包含在 **文件数** 和 **文件列表** 中，但不计入大小。
- 文件数量非常多的文件夹会使 **文件列表** 属性变得很大，这可能会增加数据库的大小。

## 故障排除

### 症状：“Configured path is not in allowlist”

添加集成时，表单会显示消息“Configured path is not in allowlist”。

#### 描述

Home Assistant 无权访问您输入的文件夹。

#### 解决方法

1. 将该文件夹添加到 [`allowlist_external_dirs`](/home-assistant/integrations/homeassistant/#allowlist_external_dirs)。
2. 重启 Home Assistant。
3. 再次添加该集成。

### 症状：“Configured path is not a directory”或“Configured path is not readable”

添加集成时，表单会显示其中一条消息。

#### 描述

您输入的路径不存在、是文件而不是文件夹，或者 Home Assistant 没有读取它的权限。

#### 解决方法

1. 检查您输入的完整路径是否从根目录开始，例如 `/media/recordings`。
2. 检查该文件夹是否存在于运行 Home Assistant 的系统上。
3. 检查 Home Assistant 是否有读取该文件夹的权限。

## 移除集成

此集成遵循标准集成移除流程。无需额外步骤。

{% include integrations/remove_device_service.md %}
