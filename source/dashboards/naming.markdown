---
title: "实体和卡片命名"
description: "了解默认实体名称是如何构建的，以及如何自定义名称在仪表盘卡片和徽章上的显示方式。"
related:
  - docs: /docs/configuration/customizing-entities/
    title: 自定义实体
  - docs: /dashboards/tile/
    title: 磁贴卡片
  - docs: /dashboards/button/
    title: 按钮卡片
  - docs: /dashboards/entities/
    title: 实体卡片
---

Home Assistant 会根据实体的实体名称、设备名称和父设备名称来构建每个实体的默认显示名称，并且所有使用实体的仪表盘卡片和徽章都支持灵活的名称配置。这使您可以显示自定义文本、显示诸如区域或设备名称等上下文信息，或者仅显示实体名称。

名称配置可以帮助您避免冗余信息（例如在每张卡片上重复设备名称），并创建更具上下文、更易于理解的仪表盘。

## 默认名称

如果您没有在卡片或徽章上设置名称，它将显示实体的默认名称。
默认名称按以下顺序由这些部分组成：

1. 父设备的名称（如果该实体属于[子设备](/home-assistant/docs/configuration/customizing-entities/#parent-and-child-devices)）
2. 设备的名称
3. 实体的名称

例如，一个名为 `Coffee machine` 的智能插座的 `Power` 实体会显示为 `Coffee machine Power`。
如果该实体代表其设备的主要功能，并且您[开启了属性](/home-assistant/docs/configuration/customizing-entities/#changing-the-attributes-of-an-entity) **Main entity of the device**（设备的主要实体），则它将使用设备名称，并显示为 `Coffee machine`。

当某些部分对识别实体没有帮助时，它们会被省略：

- 没有设备的实体将以其自身名称显示。
- 区域和楼层名称不会添加到默认名称中。要显示它们，请使用下文所述的名称配置。
- 如果您将实体直接分配给某个区域，而不是让它使用其设备的区域，则设备名称会被省略。
  例如，一个名为 `Heating controller` 的设备的 `Outdoor temperature` 传感器会显示为 `Heating controller Outdoor temperature`。
  如果您将该传感器分配给您的室外区域，它将显示为 `Outdoor temperature`。
- 如果实体属于已分配了自己区域的子设备，则父设备名称会被省略。例如，一个名为 `Power strip` 的插线板（父设备）上名为 `Lamp` 的插座（子设备）的主要实体将显示为 `Lamp`，而不是 `Power strip Lamp`。

要在整个 Home Assistant 中更改默认名称，请重命名该实体或其设备。
要仅在一张卡片或徽章上更改名称，请按下文所述在卡片或徽章中设置名称。

On the **Overview** dashboard and other dashboards that Home Assistant generates for you, you can't set names on individual cards.
These dashboards show the default name of each entity. On cards that are grouped under their device, they show only the entity name.
To set names on individual cards, use a dashboard you created.
If you created it from a template, such as **Overview (Legacy)**, first [take control](/dashboards/dashboards/#taking-control-of-a-generated-dashboard) of it.
After you take control, the dashboard no longer updates automatically, for example when you add new devices.

## Changing the name in the dashboard editor

1. In the top-right corner of your dashboard, select **Edit dashboard** ({% icon "mdi:pencil" %}), then select {% icon "mdi:pencil" %} on the card or badge you want to change.
2. If the editor has a **Content** section, expand it.
3. If the card shows several entities, such as the [entities card](/home-assistant/dashboards/entities/), you set the name for each entity separately.
   Select {% icon "mdi:pencil" %} next to the entity you want to rename.
4. In the **Name** field, choose how to build the name:
   - To combine parts of the name, select **Composed**.
     - To add a part, select **Add**, then select **Entity**, **Device**, **Parent device**, **Area**, or **Floor**.
       To add your own text, enter it in the search field and select it.
     - To change the order, drag the parts.
     - To remove a part, select its {% icon "mdi:close" %} button.
   - To enter your own name, select **Custom** and enter the name.
5. To go back to the default name, select **Restore default name** ({% icon "mdi:restore" %}).
6. Select **Save**.

您也可以按照以下章节所述在 YAML 中设置名称。

## 简单字符串名称

设置自定义名称的最简单方法是使用字符串来覆盖实体的显示名称。

```yaml
name: "My custom name"
```

{% configuration name-string %}
name:
  required: false
  description: A custom string to display as the name.
  type: string
{% endconfiguration %}

## 名称对象

名称也可以配置为一个带有 `type` 属性的对象，以显示有关实体的上下文信息。

### 实体名称

仅显示实体名称。实体名称是实体所代表的特定功能或数据点，不包含设备或区域名称。
如果实体是其设备的主要实体且没有自己的名称，则显示设备名称。

```yaml
name:
  type: entity
```

当您想避免重复设备名称时，这很有用，例如，当卡片已经与同一设备的其他卡片分组在一起时。

{% configuration name-entity %}
name:
  required: false
  description: Name configuration object.
  type: map
  keys:
    type:
      required: true
      description: "Type of name to display. Use `entity` to show the entity name."
      type: string
{% endconfiguration %}

### 设备名称

显示实体所属设备的名称。

```yaml
name:
  type: device
```

{% configuration name-device %}
name:
  required: false
  description: Name configuration object.
  type: map
  keys:
    type:
      required: true
      description: "Type of name to display. Use `device` to show the device name."
      type: string
{% endconfiguration %}

### 父设备名称

显示父设备的名称（如果实体属于[子设备](/home-assistant/docs/configuration/customizing-entities/#parent-and-child-devices)）。
例如，对于插线板上的一个插座，它显示插线板的名称。

```yaml
name:
  type: parent_device
```

{% configuration name-parent-device %}
name:
  required: false
  description: Name configuration object.
  type: map
  keys:
    type:
      required: true
      description: "Type of name to display. Use `parent_device` to show the parent device name."
      type: string
{% endconfiguration %}

### 区域名称

显示实体所分配到的区域的名称。

```yaml
name:
  type: area
```

{% configuration name-area %}
name:
  required: false
  description: Name configuration object.
  type: map
  keys:
    type:
      required: true
      description: "Type of name to display. Use `area` to show the area name."
      type: string
{% endconfiguration %}

### 楼层名称

显示实体所在区域所在的楼层的名称。

```yaml
name:
  type: floor
```

{% configuration name-floor %}
name:
  required: false
  description: Name configuration object.
  type: map
  keys:
    type:
      required: true
      description: "Type of name to display. Use `floor` to show the floor name."
      type: string
{% endconfiguration %}

### 自定义文本

使用对象语法显示自定义静态文本。这在与其他名称类型组合成列表时很有用。

```yaml
name:
  type: text
  text: "My label"
```

{% configuration name-text %}
name:
  required: false
  description: Name configuration object.
  type: map
  keys:
    type:
      required: true
      description: "Type of name to display. Use `text` to show custom text."
      type: string
    text:
      required: true
      description: The custom text to display.
      type: string
{% endconfiguration %}

## 组合多个名称部分

您可以通过使用列表来组合多个名称组件。这使您可以创建带有上下文信息的混合名称。每个组件之间会自动添加一个空格。

如果某个名称组件没有值（例如实体没有分配区域），Home Assistant 会自动跳过该组件。这意味着只会显示有值的组件，您不会在卡片名称中看到空白或错误。
```yaml
name:
  - type: area
  - type: device
```

此示例将显示类似 "Living Room Light Switch" 的内容。

{% configuration name-list %}
name:
  required: false
  description: A list of names to combine. Each item must be a name object.
  type: list
{% endconfiguration %}

## 示例

### 简单字符串名称

```yaml
type: tile
entity: light.living_room_ceiling_light
name: "Ceiling light"
```

这是设置自定义名称的最简单方法，用一个静态字符串覆盖实体的显示名称。

### 使用实体名称避免重复

```yaml
type: tile
entity: sensor.living_room_sensor_temperature
name:
  type: entity
```

这将显示实体名称 "Temperature" 而不是默认名称 "Living room sensor Temperature"，从而在卡片已按区域分组时避免重复。

### 组合设备和区域

```yaml
type: tile
entity: media_player.living_room_tv
name:
  - type: area
  - type: device
```

这将区域名称与设备名称组合在一起，显示类似 "Living room TV" 的内容。

### 将自定义文本与其他名称类型一起使用

```yaml
type: button
entity: switch.kitchen_lights
name:
  - type: area
  - type: text
    text: "lights"
```

这将通过组合区域名称与自定义文本显示 "Kitchen lights"。
