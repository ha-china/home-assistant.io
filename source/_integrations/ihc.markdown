---
description: 将 IHC 集成与 Home Assistant 集成的说明
ha_release: 0.62
ha_domain: ihc
related:
  - docs: /docs/configuration/
    title: 配置文件
---

适用于 Home Assistant 的 **IHC Controller** {% term integration %}（集成）允许您将 LK IHC 控制器连接到 Home Assistant。该控制器在不同国家以其他名称销售——在瑞典和挪威称为 "ELKO Living system"。

目前 Home Assistant 支持以下设备类型：

- [二进制传感器](#binary-sensor)
- [传感器](#sensor)
- [灯](#light)
- [开关](#switch)

{% term "`configuration.yaml`" %} 文件中必须包含 `ihc` 部分，并包含以下选项：
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry for two IHC controllers
ihc:
  - url: 'http://192.168.1.3'
    username: YOUR_USERNAME
    password: YOUR_PASSWORD
  - url: 'http://192.168.1.4'
    username: YOUR_USERNAME2
    password: YOUR_PASSWORD2
```

{% configuration %}
url:
  description: IHC Controller 的 URL。
  required: true
  type: string
username:
  description: IHC Controller 的用户名。
  required: true
  type: string
password:
  description: IHC Controller 的密码。
  required: true
  type: string
auto_setup:
  description: 自动设置 IHC 产品。
  required: false
  type: boolean
  default: true
info:
  description: 显示每个集成的 IHC "name"、"note" 和 "position" 属性。这将使在 Home Assistant 中识别 IHC 产品更加容易。
  required: false
  type: boolean
  default: true
{% endconfiguration %}

## IHC 产品的自动设置

如果启用了自动设置，`ihc` 集成将自动查找 IHC 产品并将其作为设备插入 Home Assistant。要禁用此功能，请将 auto_setup 设置为 false。有关可自动识别的 IHC 产品列表，请参阅各个设备类型的说明。

组件将获得一个默认名称，该名称由 IHC 组和 IHC 资源 id 组合而成。如果您想更改显示名称，请使用[自定义实体（entity）](/home-assistant/docs/configuration/customizing-entities/)。

## 手动设置

每个设备都与一个 IHC 资源 id 相关联。要手动设置集成，您需要从 IHC 项目中指定资源 id。IHC 项目是您使用 LK IHC Visual 或类似程序（如果您的控制器不是 LK 品牌）编辑/上传到 IHC Controller 的文件。

项目文件是一个 XML 文件，您可以使用任何文本/XML 编辑器查看它。您可以将其重命名为 XML 扩展名，并使用 Chrome 或 Internet Explorer 等浏览器打开。资源是 \<airlink_xxx> 或 \<dataline_xxx> 元素，在 IHC 应用程序中显示为产品的输入或输出。您也可以使用功能块的输入和输出，即项目文件中的 \<resource_input> 和 \<resource_output> 元素。

IHC 资源 id 应指定为整数值。在项目文件中，id 将以十六进制数的形式指定。

如果您想要一种更简单的方法来获取 IHC 资源 id，可以下载[Alternative Service View 应用程序](https://www.dingus.dk/updated-ihc-alternative-service-view/)。该应用程序将显示产品树。您可以展开它，选择输入和输出，选中后即可看到资源 id。

有关配置选项，请参阅每种设备类型的手册。

## 二进制传感器

在使用 IHC 二进制传感器平台之前，您必须先设置 IHC 集成。

启用自动设置后，以下产品将在 IHC 项目中被找到并设置为二进制传感器：

- Dataline 磁性触点
- Dataline Pir 传感器
- 带暮光检测的 Dataline Pir 传感器
- Dataline Pir 报警传感器
- Dataline 烟雾探测器
- Dataline 燃气探测器
- Dataline 光照传感器

## 手动配置

要手动配置 IHC 二进制传感器，请在您的 IHC 配置中插入 "binary_sensor" 部分：

```yaml
# Example configuration.yaml entry
ihc:
  - url: 'http://192.168.1.3'
    username: YOUR_USERNAME
    password: YOUR_PASSWORD
    info: true
    binary_sensor:
      - id: 12345
        name: switch_front_door
        inverting: false
        note: Magnet contact
        position: Switch in door
        type: door
```

{% configuration %}
binary_sensor:
  description: 要手动设置的二进制传感器列表。
  required: false
  type: map
  keys:
    id:
      description: IHC 资源 id。
      required: true
      type: integer
    inverting:
      description: 如果为 True，传感器将被反转。
      required: false
      type: boolean
      default: false
    name:
      description: 传感器的名称。
      required: false
      type: string
    type:
      description: 二进制传感器类型。可用类型请参阅 [Home Assistant 二进制传感器](/home-assistant/integrations/binary_sensor/)。
      required: false
      type: string
    note:
      description: 描述性备注
      required: false
      type: string
    position:
      description: 安装位置
      required: false
      type: string
{% endconfiguration %}

资源 id 应该是布尔型 IHC 资源的 id。有关 IHC 资源 id 的更多信息，请参阅[手动设置](#manual-setup)。

## 传感器

在使用 IHC 传感器平台之前，您必须先设置 IHC 集成。

启用自动设置后，以下产品将在 IHC 项目中被找到并设置为传感器：

- Dataline 温度传感器 - 将插入 2 个温度传感器
- Dataline 湿度 - 将插入 1 个湿度传感器和 2 个温度传感器（计算露点）
- Dataline Lux - 将插入 1 个光照传感器和 1 个温度传感器

要手动配置 IHC 传感器，请在您的 IHC 配置中插入 "sensor" 部分：

```yaml
ihc:
  - url: 'http://192.168.1.3'
    username: YOUR_USERNAME2
    password: YOUR_PASSWORD2
    info: true
    sensor:
      - id: 12345
        name: Temperatur_living_room
        unit_of_measurement: "°C"
        note: Floor and wall temp.
        position: On wall between windows
      - id: 23456
        ...
```

{% configuration %}
sensor:
  description: 要手动设置的传感器列表。
  required: false
  type: map
  keys:
    id:
      description: IHC 资源 id。
      required: true
      type: integer
    name:
      description: 传感器的名称。
      required: false
      type: string
    unit_of_measurement:
      description: 定义传感器的测量单位（如有）。
      required: false
      type: string
    note:
      description: 描述性备注。
      required: false
      type: string
    position:
      description: 安装位置。
      required: false
      type: string
{% endconfiguration %}

资源 id 应该是 IHC 浮点型资源。有关 IHC 资源 id 的更多信息，请参阅[手动设置](#manual-setup)。

## 灯

在使用 IHC 灯平台之前，您必须先设置 IHC 集成。

启用自动设置后，以下产品将在 IHC 项目中被找到并设置为灯设备：

- 无线灯具插座调光器
- 无线调光器
- 无线 4 键组合调光器
- 无线 4 键触摸组合调光器
- 无线 2 键触摸组合调光器
- 无线灯具插座继电器
- 无线 4 键组合继电器
- 无线 2 键组合继电器
- 无线移动调光器
- Dataline 灯具插座

要手动配置 IHC 灯，请在您的 IHC 配置中插入 "light" 部分：

```yaml
ihc:
  - url: 'http://192.168.1.3'
    username: YOUR_USERNAME2
    password: YOUR_PASSWORD2
    info: true
    light:
      - id: 12345
        name: tablelight
      - id: 23432
```

{% configuration %}
light:
  description: 要手动设置的灯列表
  required: false
  type: map
  keys:
    dimmable:
      description: 如果 IHC 资源是亮度级别，则设置为 True。
      required: false
      type: boolean
      default: false
    id:
      description: IHC 资源 id。
      required: true
      type: integer
    on_id:
      description: 可选的 IHC 资源 id，将脉冲该资源以打开此灯。
      required: false
      type: integer
    off_id:
      description: 可选的 IHC 资源 id，将脉冲该资源以关闭此灯。
      required: false
      type: integer
    name:
      description: 集成的名称
      required: false
      type: string
    note:
      description: 描述性备注。
      required: false
      type: string
    position:
      description: 安装位置。
      required: false
      type: string
{% endconfiguration %}

在上面的示例中，12345 是 IHC 资源 id，"tablelight" 是名称。IHC 资源 id 可以是调光器的亮度级别，也可以是继电器的布尔型输出。有关 IHC 资源 id 的更多信息，请参阅[手动设置](#manual-setup)。

## 开关

在使用 IHC 开关平台之前，您必须先设置 IHC 集成。

启用自动设置后，以下产品将在 IHC 项目中被找到并设置为开关设备：

- 无线插头插座
- 无线继电器
- 移动无线继电器
- Dataline 插头插座

要手动配置 IHC 开关，请在您的 IHC 配置中插入 "switch" 部分：

```yaml
ihc:
  - url: 'http://192.168.1.3'
    username: YOUR_USERNAME
    password: YOUR_PASSWORD
    info: true
    switch:
      - id: 12345
      - id: 12346
```

{% configuration %}
switch:
  description: 要手动设置的开关列表
  required: false
  type: map
  keys:
    id:
      description: IHC 资源 id。
      required: true
      type: integer
    on_id:
      description: 可选的 IHC 资源 id，将脉冲该资源以打开此开关。
      required: false
      type: integer
    off_id:
      description: 可选的 IHC 资源 id，将脉冲该资源以关闭此开关。
      required: false
      type: integer
    name:
      description: 集成的名称
      required: false
      type: string
    note:
      description: 描述性备注。
      required: false
      type: string
    position:
      description: 安装位置。
      required: false
      type: string
{% endconfiguration %}

资源 id 应该是布尔型资源（开/关）。有关 IHC 资源 id 的更多信息，请参阅[手动设置](#manual-setup)。

{% include integrations/actions.md %}
