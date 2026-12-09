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

To organize your Home Assistant setup, use short names for floors, areas, devices, and entities.
Assign devices to areas and areas to floors instead of repeating their location in every name.
Home Assistant can use this information when it creates new entity IDs.
To avoid repeated names, don't include the area name in a device name, and don't include the area or device name in an entity name.

_实体名称_ 用于标识特定的功能或数据点，例如 `Temperature` 或 `Power`。
默认情况下，当实体属于某个设备时，Home Assistant 会将设备名称与实体名称一起显示，例如 `Thermostat Temperature`。

如果设备是一个[子设备](#parent-and-child-devices)，例如插线板上的一个插座，Home Assistant 还会添加父设备的名称，除非该子设备有自己的区域。

重命名实体时，只需输入实体名称。
Home Assistant 会在需要的地方添加设备名称。

_实体 ID_ 用于在自动化、脚本和其他配置中标识实体，例如 `sensor.living_room_thermostat_temperature`。
更改实体名称不会更改其实体 ID。
重命名楼层、区域或设备，或将设备移动到另一个区域，也不会更改实体 ID。
自动化、脚本和历史记录通过实体 ID 引用实体，因此重命名后它们仍能正常工作。
如果您使用的[模板](/home-assistant/docs/templating/)通过名称查找区域、楼层或设备，例如 `area_entities("Living room")`，请在重命名后更新模板中的名称。

在您的 Home Assistant 设置中请遵循以下建议：

- Name each item for what it is, rather than where it is or what it belongs to. For example, name an area `Living room` instead of `Ground floor living room`, and a device `Multi sensor` instead of `Office multi sensor`.
- Give each area and floor a unique name. Unlike devices and entities, two areas cannot have the same name. For example, if you have a bathroom on each floor, name them `Bathroom` and `Guest bathroom`.
- Use the device name to identify the physical device and the entity name to identify what the device reports or controls. For example, a device named `Thermostat` can have an entity named `Temperature`.
  For a smart plug, you can keep a name for the hardware, such as `Smart plug`, or name it after the appliance it controls, such as `Coffee machine`. Choose the name that helps you find the device.
- If an entity represents the main function of its device, such as the switch of a smart plug, rename the device instead of the entity. Then [turn on **Main entity of the device**](#changing-the-attributes-of-an-entity) for that entity. For example, rename a smart plug to `Coffee machine`, and its switch is shown as `Coffee machine` instead of `Smart plug Switch`.
- Leave **Main entity of the device** turned off for devices with several functions of equal importance, such as a multi sensor or a weather station. Give each of their entities a short name for its function instead, such as `Temperature` and `Humidity`.
- An entity can measure or control something in a different area than its device.
  This is common for devices that are installed in one place but serve other rooms, such as a multi-channel relay in your fuse box that switches the lights in several rooms.
  In that case, [assign the entity its own area](/home-assistant/docs/organizing/areas/#to-assign-an-entity-to-a-different-area-than-its-device), and Home Assistant shows the entity name without the device name.
  For example, a ventilation unit in the attic can have a sensor for the outdoor air at its intake.
  Assign that sensor to your outdoor area, and it's shown as `Air temperature` instead of `Ventilation unit Air temperature`.
- If a device gets its name from another system, such as Zigbee2MQTT, and that name already includes the area or the function, rename the device in Home Assistant. You can also change the name in the other system.
- Give otherwise identical devices a distinguishing name that is meaningful to you. For example, use `Left window sensor` and `Right window sensor` if their position is how you tell them apart.
- [Assign an area to each device](/home-assistant/docs/organizing/areas/#assigning-an-area-to-a-device-from-the-devices-dashboard) and [assign a floor to each area](/home-assistant/docs/organizing/areas/#assigning-areas-to-floors-and-adding-labels). Home Assistant uses this information in pickers, dialogs, and tables, so you do not need to include the location in the names of areas, devices, and entities.
- [Change the displayed name on a dashboard card](/home-assistant/dashboards/naming/) when you only want a different label in that dashboard. You can choose which parts of the name to show, or enter your own text. You do not need to change the entity name.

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
   - 如有需要，您可以从 **Show as** 菜单中选择不同的[设备类别（device class）](/home-assistant/integrations/homeassistant/#device-class)。
   - 如果愿意，可以添加[标签（label）](/home-assistant/docs/organizing/labels/)。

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

当您不需要看到某个实体但仍希望它正常工作时，可以将其隐藏。例如，如果您将多盏灯合并为一个[灯组（light group）](/home-assistant/integrations/group/)，可以隐藏单个灯，只显示灯组。

隐藏的实体仍会正常工作：

- 其状态仍会更新，其历史记录仍会被记录。
- 直接使用该实体的自动化、脚本和仪表盘卡片仍能正常工作。
- 您仍然可以通过动作控制它。

Home Assistant 会在以下位置跳过隐藏的实体：

- Home Assistant 自动填充的仪表盘。您仍然可以自己将隐藏的实体添加到仪表盘中。
- 以区域、设备或标签为目标的触发器、条件和动作。要以隐藏的实体为目标，请直接选择该实体。
- 语音助手，例如 Assist：新添加的隐藏实体默认不会被暴露。隐藏一个已经暴露的实体不会改变这一点。要查看哪些实体被暴露，请前往 {% my voice_assistants title="**Settings** > **Voice assistants**" %} 并选择 **Expose** 标签页。

一些集成会为您隐藏实体。例如，如果您在创建[分组辅助元素（group helper）](/home-assistant/integrations/group/#group-options)时打开了 **Hide members**，该分组的成员将被隐藏。这些实体的设置会显示是谁隐藏了它们，例如 **Hidden by Integration.**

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

Home Assistant generates entity IDs for new entities from the parts you include in the entity ID format, such as the floor, area, parent device, device, and entity name.
For example, a temperature sensor on a thermostat in the living room might have the entity ID `sensor.living_room_thermostat_temperature`.
By default, the format uses the area, parent device, device, and entity name, in that order.
For more information about parent devices, refer to [Parent and child devices](#parent-and-child-devices).
Parts without a value are left out.
The entity ID format only applies to entity IDs.
It doesn't change the names shown in the UI.
For example, the area is part of the default entity ID format, but it's not part of the default name that Home Assistant shows on dashboards.
To show the area on a dashboard card, [change the displayed name](/home-assistant/dashboards/naming/).
To get the most out of the default entity ID format, check the [recommendations on entity naming and related elements](#recommendations-on-entity-naming-and-related-elements).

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

{% tip %}
If your device names already include the area, such as `Kitchen light switch` for a device in your kitchen, the area appears twice in new entity IDs, such as `switch.kitchen_kitchen_light_switch`.
To avoid this, remove **Area** from the format before you add devices or recreate entity IDs.
You can also remove the area from the device names first, and then recreate their entity IDs.
{% endtip %}

## Customizing an entity in YAML

如果您的实体不受支持，或者无法通过用户界面自定义所需的内容，则需要编辑 {% term "`configuration.yaml`" %} 文件中的设置。有关实体配置变量和[设备类别（device class）](/home-assistant/integrations/homeassistant/#device-class)信息的详细说明，请参阅 [Home Assistant Core 集成文档](/home-assistant/integrations/homeassistant/)。

## 父设备和子设备

有些设备由更小的部分组成，每个部分都像是一个独立的设备。例如，插线板可以将其每个插座显示为单独的设备。在 Home Assistant 中，插线板是_父设备_，每个插座是_子设备_，拥有自己的实体，例如该插座的用电量。

设备是否有子设备由提供该设备的集成决定。您无法自行添加或更改这一点。
由多个部分组成的设备，例如插线板或双联墙壁开关，最好显示为子设备。
如果您设备的集成尚不支持子设备，您可以请求其维护者添加该功能。

您可以在多个位置查看哪些设备属于一起，例如在父设备页面上会列出其子设备，而在子设备页面上会显示其所属的设备。

By default, new entity IDs include the name of the parent device. For more information, refer to [Changing the entity ID format for new entities](#changing-the-entity-id-format-for-new-entities).

## Troubleshooting

{% details "The device name appears twice in the name of an entity" %}

### Symptom

An entity is shown with the device name, or part of it, twice, such as `Tasmota Lavalamp Lavalamp`.

#### Description

Home Assistant shows the device name in front of the entity name.
If the entity name also contains the device name, that part appears twice.

#### Resolution

1. Open the settings of the entity, as described in [Changing the attributes of an entity](#changing-the-attributes-of-an-entity).
2. Remove the device name from the entity name, so that it only describes the function, such as `Light`.
   - If the entity represents the main function of its device, turn on **Main entity of the device** instead. The entity is then shown with only the device name.
3. Select **Update**.

{% enddetails %}

{% details "The device name is shown in front of an entity name I entered" %}

### Symptom

You entered a name for an entity, but Home Assistant shows the device name in front of it.

#### Description

By default, Home Assistant shows the device name together with the entity name, so that you can tell the entities of different devices apart.
For more information, refer to the [recommendations on entity naming and related elements](#recommendations-on-entity-naming-and-related-elements).

#### Resolution

Choose the fix that fits your device:

- If the entity represents the main function of a device, such as the switch of a smart plug, [rename the device](#renaming-a-device) and turn on **Main entity of the device** for the entity.
- If the device is named after its hardware, such as `athom_sw04_01`, [rename the device](#renaming-a-device) to a name that helps you identify it.
- If the entity measures or controls something in a different area than its device, such as a channel of a multi-channel relay in your fuse box, [assign the entity its own area](/home-assistant/docs/organizing/areas/#to-assign-an-entity-to-a-different-area-than-its-device). The device name is then left out.
- If you only want a shorter name on one dashboard card, [set the name on the card](/home-assistant/dashboards/naming/). The entity name stays the same everywhere else.

{% enddetails %}

{% details "A `friendly_name` set with `customize` in YAML isn't shown" %}

### Symptom

You set a `friendly_name` for an entity with `customize` in your {% term "`configuration.yaml`" %} file, but dashboards show a different name.

#### Description

If an entity has a unique ID, Home Assistant shows the name from the entity settings instead of the `friendly_name` from `customize`.
The UI only shows the `friendly_name` for entities without a unique ID, which you can't rename in the UI.
Templates that read the `friendly_name` attribute still get the value from `customize`.

#### Resolution

Rename the entity in the UI, as described in [Changing the attributes of an entity](#changing-the-attributes-of-an-entity).
Enter only the entity name, without the device name.

{% enddetails %}
