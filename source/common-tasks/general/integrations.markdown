---
title: "集成"
description: "如何添加集成、添加集成的另一个实例，以及从 Home Assistant 中移除集成实例。"
related:
  - docs: /docs/apps-and-integrations/
    title: Apps and integrations
  - docs: /integrations/
    title: List of integrations
  - docs: /getting-started/integration/
    title: "Tutorial: Add your first integration"
---
这些任务对每个集成的工作方式都相同。
关于某个集成特有的内容，请参阅该集成的文档。

## 添加集成

{% term integration %} 将 Home Assistant 连接到某个设备或服务。
每次设置集成时，你都会添加一个集成实例。
每个集成的文档都说明了如何添加该特定集成，以及在设置过程中需要输入什么内容。
以下是通用步骤：

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %}，在右下角选择 **添加集成**。
   - 结果：**添加设备或集成** 对话框打开。
2. 在搜索字段中输入集成的名称，然后选择它。
3. 按照屏幕上的步骤操作。
   - 每个集成的问题各不相同。
     有关说明，请参阅该集成的文档。
4. 在 **名称与分配** 对话框中，你可以为每个新设备或服务输入名称并选择一个 {% term area %}。
   - 区域将某个房间或你家中其他部分的设备分组。
     对于不绑定到房间的服务（例如天气预报），通常不需要区域。
     要了解更多信息，请参阅 [区域](/home-assistant/docs/organizing/areas/)。
5. 选择 **完成**。
   - 如果你没有更改任何内容，该按钮称为 **跳过并完成**。
   - 结果：该集成会出现在 **集成** 页面的列表中。

## 添加集成的另一个实例

许多 {% term integrations %} 可以多次设置。
例如，使用 [Met.no](/home-assistant/integrations/met/) 时，你可以为每个想要获取天气预报的地点添加一个实例。
另一个实例的作用取决于该集成。
有关详细信息，请参阅该集成的文档。

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %}，然后选择该集成。
2. 选择用于添加另一个实例的按钮。
   - 按钮的名称取决于该集成。例如，它可能称为 **添加设备**、**添加中枢**、**添加服务** 或 **添加条目**。
   - 如果没有此类按钮，则该集成只允许一个实例。
     例如，[MQTT](/home-assistant/integrations/mqtt/) 集成只能设置一次。
3. 按照屏幕上的步骤操作。

## 移除集成实例

如果你不再想在 Home Assistant 中使用某个设备或服务，可以移除其集成实例，包括其所有设备和实体。

以下步骤适用于大多数集成。某些集成需要更多步骤，例如重置设备或删除凭据。有关这些步骤，请参阅该集成的文档。

{% include integrations/remove_device_service_steps.md %}
