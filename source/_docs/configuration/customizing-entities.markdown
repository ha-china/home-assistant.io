---
title: "自定义实体"
description: "重命名或隐藏实体，选择新实体 ID 的生成方式，以及更改实体图标或其他属性。"
related:
  - docs: /dashboards/naming/
    title: 实体和卡片命名
  - docs: /integrations/homeassistant/
  - docs: /docs/configuration/
    title: configuration.yaml 文件
  - docs: /docs/configuration/troubleshooting/
  - docs: /docs/organizing/labels/
---

添加新设备后，您可能会发现其自动分配的实体 ID 过于技术化，或者想要更改实体的名称。
您可以个性化这些元素或修改其他属性，例如图标。

## 关于实体命名及相关元素的建议

为了组织好您的 Home Assistant 设置，请为楼层、区域、设备和实体使用简短的名称。
将设备分配给区域、将区域分配给楼层，而不是在每个名称中重复其位置信息。
Home Assistant 在创建新实体 ID 时可以使用这些信息。

_实体名称_ 用于标识特定的功能或数据点，例如 `Temperature` 或 `Power`。
默认情况下，当实体属于某个设备时，Home Assistant 会将设备名称与实体名称一起显示，例如 `Thermostat Temperature`。

如果设备是一个[子设备](#parent-and-child-devices)，例如插线板上的一个插座，Home Assistant 还会添加父设备的名称，除非该子设备有自己的区域。

重命名实体时，只需输入实体名称。
Home Assistant 会在需要的地方添加设备名称。

_实体 ID_ 用于在自动化、脚本和其他配置中标识实体，例如 `sensor.living_room_thermostat_temperature`。
更改实体名称不会更改其实体 ID。
重命名楼层、区域或设备，或将设备移动到另一个区域，也不会更改实体 ID。
自动化、脚本和历史记录通过实体 ID 引用实体，因此重命名后它们仍能正常工作。
如果您使用的[模板](/docs/templating/)通过名称查找区域、楼层或设备，例如 `area_entities("Living room")`，请在重命名后更新模板中的名称。

在您的 Home Assistant 设置中请遵循以下建议：

- 根据物品是什么来命名，而不是根据它在哪里或属于什么。例如，将区域命名为 `Living room` 而不是 `Ground floor living room`，将设备命名为 `Multi sensor` 而不是 `Office multi sensor`。
- 为每个区域和楼层使用唯一的名称。与设备和实体不同，两个区域不能使用相同的名称。例如，如果每层楼都有一个浴室，请将它们命名为 `Bathroom` 和 `Guest bathroom`。
- 使用设备名称标识物理设备，使用实体名称标识设备报告或控制的内容。例如，名为 `Thermostat` 的设备可以有一个名为 `Temperature` 的实体。
  对于智能插座，您可以保留硬件名称，例如 `Smart plug`，或根据其控制的电器命名，例如 `Coffee machine`。选择能帮助您找到设备的名称。
- 如果实体代表其设备的主要功能，例如智能插座的开关，请重命名设备而不是实体。然后为该实体[打开 **Main entity of the device**](#changing-the-attributes-of-an-entity)。例如，将智能插座重命名为 `Coffee machine`，其开关将显示为 `Coffee machine` 而不是 `Smart plug Switch`。
- 对于具有多个同等重要功能的设备，例如多合一传感器或气象站，请保持 **Main entity of the device** 关闭。改为为每个实体赋予一个表示其功能的简短名称，例如 `Temperature` 和 `Humidity`。
- 在极少数情况下，实体测量或控制的是与其设备不同的区域中的内容。此时请[为实体分配自己的区域](/docs/organizing/areas/#to-assign-an-entity-to-a-different-area-than-its-device)，Home Assistant 将只显示实体名称而不带设备名称。例如，阁楼中的新风机组可能有一个用于其进风口室外空气的传感器。将该传感器分配给您的室外区域，它将显示为 `Outdoor Air temperature` 而不是 `Outdoor Ventilation unit Air temperature`。
- 如果设备的名称来自其他系统，例如 Zigbee2MQTT，并且该名称已包含区域或功能，请在 Home Assistant 中重命名该设备。您也可以在其他系统中更改名称。
- 为其他方面完全相同的设备起一个对您有意义的区分名称。例如，如果通过位置来区分，可以使用 `Left window sensor` 和 `Right window sensor`。
- [为每个设备分配区域](/docs/organizing/areas/#assigning-an-area-to-a-device-from-the-devices-dashboard)并[为每个区域分配楼层](/docs/organizing/areas/#assigning-areas-to-floors-and-adding-labels)。Home Assistant 会在选择器、对话框和表格中使用这些信息，因此您无需在区域、设备和实体的名称中包含位置信息。
- 当您只想在该仪表盘中使用不同的标签时，可以[更改仪表盘卡片上显示的名称](/dashboards/naming/)。您可以选择显示名称的哪些部分，或输入自己的文本。您无需更改实体名称。

如果您已经在使用适合自己的命名策略，则无需重命名现有项目。
将这些建议用于新项目，或在现有名称使项目难以识别时使用。

## 更改实体的属性

要更改实体属性，请按照以下步骤操作：

1. 前往 {% my entities title="**Settings** > **Devices & services** > **Entities**" %} 并从列表中选择该实体。
2. 在右上角，选择 **Settings** {% icon "mdi:cog-outline" %}。
3. 输入或编辑属性：
   - 输入或编辑实体 ID，例如将其缩短为 `binary_sensor.lumi_sensor_aq2_opening`。
     - 您可以使用小写字母、数字和下划线。
     - ID 不能以下划线开头或结尾。
      - 要撤销更改并将 ID 恢复为默认值，请选择 {% icon "mdi:restore" %} 图标。
      - 要为设备重新生成所有实体 ID，请前往 {% my devices title="**Settings** > **Devices & services** > **Devices**" %}，选择该设备，然后选择 **Menu** {% icon "mdi:dots-vertical" %} > **Recreate entity IDs**。
        重新生成实体 ID 会使用当前的实体 ID 格式生成新的实体 ID。
        它不会更改实体名称。
      - 用于生成实体 ID 的术语取决于几个因素。优先级如下：
        1. 如果您更改了实体的名称，将使用实体名称。
        2. 集成建议的实体 ID（只有少数集成会这样做）。
        3. 用户语言中的默认名称（如果使用拉丁字母）。
           如果使用的不是拉丁字母，实体 ID 将基于英文默认名称。这是因为实体 ID 必须使用小写字母、数字和下划线。

   - 输入或编辑实体名称。
     - 要恢复为集成提供的名称，请在名称字段中选择 **Restore default name** {% icon "mdi:restore" %}，然后选择 **Update**。如果集成没有为该实体提供名称，这将改为打开 **Main entity of the device**。
     - 如果实体代表其设备的主要功能，您可以改为打开 **Main entity of the device**。此时实体将以设备名称来称呼。例如，如果名为 `Coffee machine` 的智能插座有一个名为 `Power` 的实体，该实体将显示为 `Coffee machine` 而不是 `Coffee machine Power`。该实体还会使用其设备的区域。要重命名设备，请选择 **change the device name**，或按照[重命名设备](#renaming-a-device)中的步骤操作。
   - 如有需要，您可以从 **Show as** 菜单中选择不同的[设备类别（device class）](/integrations/homeassistant/#device-class)。
   - 如果愿意，可以添加[标签（label）](/docs/organizing/labels/)。

4. 要应用更改，请选择 **Update**。
5. 如果您更改了实体 ID，并且在自动化或脚本中使用了该实体，请同时更新那里的实体 ID。
   - 仅更改实体名称不会影响您的自动化或脚本，因为它们引用的是实体 ID。
   - 前往 {% my automations title="**Settings** > **Automations & scenes**" %}，打开相应的标签页，找到您的自动化或脚本。

## 重命名设备

设备名称和实体名称是相互独立的，重命名设备不会更改其实体的名称。在实体需要更多上下文的地方，例如仪表盘卡片或实体选择器中，Home Assistant 会将设备名称与实体名称一起显示。例如，如果您将设备 `Smart plug` 重命名为 `Coffee machine`，其 `Power` 实体将显示为 `Coffee machine Power`。

要重命名设备，请按照以下步骤操作：

1. 前往 {% my devices title="**Settings** > **Devices & services** > **Devices**" %} 并选择该设备。
2. 在右上角，选择 **Edit settings** ({% icon "mdi:pencil" %})。
3. 在 **Name** 字段中，输入新名称。
   - 要恢复为集成提供的名称，请清空该字段。
4. 要应用更改，请选择 **Update**。

重命名设备不会更改其实体的实体 ID，因此您的自动化和脚本仍能正常工作。

## 隐藏的实体

当您不需要看到某个实体但仍希望它正常工作时，可以将其隐藏。例如，如果您将多盏灯合并为一个[灯组（light group）](/integrations/group/)，可以隐藏单个灯，只显示灯组。

隐藏的实体仍会正常工作：

- 其状态仍会更新，其历史记录仍会被记录。
- 直接使用该实体的自动化、脚本和仪表盘卡片仍能正常工作。
- 您仍然可以通过动作控制它。

Home Assistant 会在以下位置跳过隐藏的实体：

- Home Assistant 自动填充的仪表盘。您仍然可以自己将隐藏的实体添加到仪表盘中。
- 以区域、设备或标签为目标的触发器、条件和动作。要以隐藏的实体为目标，请直接选择该实体。
- 语音助手，例如 Assist：新添加的隐藏实体默认不会被暴露。隐藏一个已经暴露的实体不会改变这一点。要查看哪些实体被暴露，请前往 {% my voice_assistants title="**Settings** > **Voice assistants**" %} 并选择 **Expose** 标签页。

一些集成会为您隐藏实体。例如，如果您在创建[分组辅助元素（group helper）](/integrations/group/#group-options)时打开了 **Hide members**，该分组的成员将被隐藏。这些实体的设置会显示是谁隐藏了它们，例如 **Hidden by Integration.**

## 隐藏与禁用实体的对比

隐藏和禁用都能让实体不碍事，但它们的工作方式不同。隐藏的实体仍会正常工作，Home Assistant 只是在某些位置跳过它。禁用的实体则完全不会被添加到 Home Assistant 中：它没有状态，不会记录历史，您也无法控制它。

对于仍然需要但不想看到的实体，请将其隐藏。对于完全不需要的实体，请将其禁用。

添加设备时，许多集成会禁用其中一些较少使用的实体，例如信号强度。要使用这些实体之一，请启用它。具体步骤请参阅[禁用或启用实体](#disabling-or-enabling-an-entity)。

## 隐藏实体

要隐藏实体，请按照以下步骤操作：

1. 前往 {% my entities title="**Settings** > **Devices & services** > **Entities**" %} 并从列表中选择该实体。
2. 在右上角，选择 **Settings** {% icon "mdi:cog-outline" %}。
3. 关闭 **Visible**。
4. 选择 **Update**。

要重新显示该实体，请打开 **Visible**。

要一次隐藏多个实体，请按照以下步骤操作：

1. 前往 {% my entities title="**Settings** > **Devices & services** > **Entities**" %}。
2. 在表格上方，选择 **Enter selection mode** {% icon "mdi:format-list-checks" %}，然后选择这些实体。
3. 选择 **Action** {% icon "mdi:dots-vertical" %} > **Hide selected**。
4. 要确认，请选择 **Hide**。

要重新显示它们，请选择 **Action** {% icon "mdi:dots-vertical" %} > **Unhide selected**。

## 禁用或启用实体

要禁用实体，请按照以下步骤操作：

1. 前往 {% my entities title="**Settings** > **Devices & services** > **Entities**" %} 并从列表中选择该实体。
2. 在右上角，选择 **Settings** {% icon "mdi:cog-outline" %}。
3. 关闭 **Enabled**。
4. 选择 **Update**。

要启用实体，请按照以下步骤操作：

1. 找到被禁用的实体：
   - 在其设备页面上，选择显示禁用实体数量的链接，例如 **+2 disabled entities**。然后选择该实体。
   - 或者，前往 {% my entities title="**Settings** > **Devices & services** > **Entities**" %}。在 **Filters** 中的 **Status** 下，选择 **Disabled**。然后选择该实体。
2. 在右上角，选择 **Settings** {% icon "mdi:cog-outline" %}。
3. 打开 **Enabled**。
4. 选择 **Update**。
   - 结果：系统会提示您该实体将在短暂延迟后添加，或者您需要先重启 Home Assistant。

要一次禁用或启用多个实体，请按照以下步骤操作：

1. 前往 {% my entities title="**Settings** > **Devices & services** > **Entities**" %}。
   - 要启用实体，请在 **Filters** 中的 **Status** 下选择 **Disabled**。
2. 在表格上方，选择 **Enter selection mode** {% icon "mdi:format-list-checks" %}，然后选择这些实体。
3. 选择 **Action** {% icon "mdi:dots-vertical" %} > **Disable selected** 或 **Enable selected**。
4. 要确认，请选择 **Disable** 或 **Enable**。
   - 结果：当您启用实体时，系统会提示您它们将在短暂延迟后添加，或者您需要先重启 Home Assistant。

## 更改新实体的实体 ID 格式

Home Assistant 会根据实体 ID 格式中包含的部分为新实体生成实体 ID，例如楼层、区域、父设备、设备和实体名称。
例如，客厅中恒温器上的温度传感器的实体 ID 可能是 `sensor.living_room_thermostat_temperature`。
默认情况下，该格式依次使用区域、父设备、设备和实体名称。
有关父设备的更多信息，请参阅[父设备和子设备](#parent-and-child-devices)。
没有值的部分会被省略。
要充分利用默认的实体 ID 格式，请查看[关于实体命名及相关元素的建议](#recommendations-on-entity-naming-and-related-elements)。

不过，您可以通过定义使用哪些部分及其顺序来更改实体 ID 的默认格式。您设置的新格式仅在 Home Assistant 生成新实体 ID 时使用，因此现有实体将保留其当前的实体 ID。您之后仍可以在实体设置中重命名实体 ID。

{% note %}
一些集成会为新实体建议自己的实体 ID。在这种情况下，不会使用此格式。
{% endnote %}

要更改格式：

1. 前往 **Settings** > **System** > **Entity ID format**。
2. 添加、删除或重新排序 **Floor**、**Area**、**Parent device**、**Device** 和 **Entity** 部分，以构建您想要的格式。**Examples** 会显示有父设备和没有父设备的设备的结果。
3. 选择 **Save**。

如果您想恢复为默认格式，请选择 **Reset to default**。

当您为设备重新生成实体 ID 时，Home Assistant 将使用新格式来生成它们。

## 在 YAML 中自定义实体

如果您的实体不受支持，或者无法通过用户界面自定义所需的内容，则需要编辑 {% term "`configuration.yaml`" %} 文件中的设置。有关实体配置变量和[设备类别（device class）](/integrations/homeassistant/#device-class)信息的详细说明，请参阅 [Home Assistant Core 集成文档](/integrations/homeassistant/)。

## 父设备和子设备

有些设备由更小的部分组成，每个部分都像是一个独立的设备。例如，插线板可以将其每个插座显示为单独的设备。在 Home Assistant 中，插线板是_父设备_，每个插座是_子设备_，拥有自己的实体，例如该插座的用电量。

设备是否有子设备由提供该设备的集成决定。您无法自行添加或更改这一点。
由多个部分组成的设备，例如插线板或双联墙壁开关，最好显示为子设备。
如果您设备的集成尚不支持子设备，您可以请求其维护者添加该功能。

您可以在多个位置查看哪些设备属于一起，例如在父设备页面上会列出其子设备，而在子设备页面上会显示其所属的设备。

默认情况下，新实体 ID 会包含父设备的名称。更多信息请参阅[更改新实体的实体 ID 格式](#changing-the-entity-id-format-for-new-entities)。
