---
description: 将 Nobø Ecohub 集成到 Home Assistant 的说明。
ha_release: '2022.10'
ha_domain: nobo_hub
related:
  - docs: /docs/organizing/areas/#creating-an-area
    title: Home Assistant 中的区域
  - docs: /docs/automation/
    title: 自动化
---

**Nobø Ecohub** {% term integration %} 将 Home Assistant 连接到您的 [Nobø Ecohub](https://en.nobo.no/product/nobo-hub)，这是 Glen Dimplex Nordic AS 出品的一款挪威供暖控制器。该集线器管理电暖器、地暖以及按地理区域（zone）分组的开/关接收器，并让您可以遵循带有节能、舒适和外出设定点的每周供暖计划。

通过此集成，您可以控制供暖区域、切换周配置文件，并从任何已连接的 Nobø Switch 读取温度——全部通过本地网络完成，无需依赖云服务。

此集成未获得 Glen Dimplex Nordic AS 的官方支持或认可，作者和维护者也不是 Glen Dimplex Nordic AS 的官方合作伙伴。

## 您可以如何使用此集成

Nobø Ecohub 主要用于北欧地区使用电供暖的住宅和度假小屋。使用此集成可以做的典型事情包括：

- 直接从仪表盘控制供暖区域，使用与 Nobø Energy 移动应用中相同的节能、舒适和外出预设。
- 通过自动化切换区域的活动周配置文件。例如，当您周五出发旅行时，将小屋切换到其周末配置文件。
- 当所有人都离开家时触发全局覆盖（例如外出或节能），并在有人回家时再次清除。
- 使用 Nobø Switch 的温度读数作为自动化的触发器，或在仪表盘上与其他房间传感器一起显示。
- 根据室外温度、电价或太阳能发电量切换预设或周配置文件，从而将 Nobø 加热器与热泵等其他热源协调起来。
- 将某个区域的加热器完全关闭，例如在供暖季之外关闭小屋供暖。请参阅[将区域完全关闭](#turning-a-zone-fully-off)了解推荐的方法。

## 支持的设备

此集成围绕 Nobø Ecohub 构建，支持集线器自身管理的设备：

- **Nobø Ecohub**：您的 Nobø 系统与 Home Assistant 之间的桥梁。您在集线器中配置的每个区域都会在 Home Assistant 中呈现。
- **加热器和开/关接收器**：地暖和壁挂式加热器，以及区域中的任何开/关接收器，都通过其区域的气候（climate）实体进行控制。带有支持远程控制的内置恒温器的加热器，可让您从 Home Assistant 更改区域的节能和舒适温度。
- **Nobø Switch (SW4)**：作为温度{% term sensor %}呈现。如果该开关在 Nobø Energy 应用中已关联到某个区域，其温度也会显示为该区域的当前温度。

单个加热器、开关和区域必须使用 Nobø Energy 移动应用添加和配置。Home Assistant 只读取集线器已知的所有信息。

每个区域都会作为设备添加到 Home Assistant 中，其区域名称会作为建议的[区域（area）](/home-assistant/docs/organizing/areas/#creating-an-area)提供。您可以接受该建议，将区域的实体与该房间的其他实体分组在一起，也可以选择其他区域。

## 前提条件

在添加此集成之前，请确保满足以下条件：

- 您的 Nobø Ecohub 已通电并连接到您的网络。
- 您的区域、加热器以及任何 Nobø Switch 已在 Nobø Energy 移动应用中设置完成，并且您可以从应用中控制它们。
- 您知道集线器序列号的最后 3 位数字。完整的 12 位序列号印在集线器背面的标签上。
- 如果您的集线器与 Home Assistant 不在同一网络中，例如在 IoT VLAN 上，请确保该网络可从 Home Assistant 路由到达，并且您知道集线器的 IP 地址。

{% include integrations/config_flow.md %}

在大多数情况下，集线器会在您的网络上被自动发现，您只需输入 3 位序列号后缀。如果未发现集线器，请在设备列表中选择**手动**，并输入完整的 12 位序列号以及集线器的 IP 地址。

{% configuration_basic %}
Discovered hubs:
  description: "选择在本地网络上发现的 Nobø Ecohub，或选择**手动**以手动输入详细信息。"
Serial number suffix (3 digits):
  description: "印在 Nobø Ecohub 背面的序列号的最后 3 位数字。用于确认您拥有该被发现的集线器。"
Serial number (12 digits):
  description: "印在 Nobø Ecohub 背面的完整 12 位序列号。仅在手动添加集线器时需要。"
IP address:
  description: "您的 Nobø Ecohub 的 IP 地址。仅在手动添加集线器时需要，例如当集线器与 Home Assistant 不在同一网络时。"
{% endconfiguration_basic %}

## 重新配置

您可以在不移除并重新添加集成的情况下更新 IP 地址。

这在以下情况下很有用：

- 集线器已移至新网络，存储的 IP 地址不再能访问它。
- 您想在内部和外部地址之间切换（例如，当集线器在多个子网上均可访问时）。

1. 转到 {% my integrations title="**Settings** > **Devices & services**" %}。
2. 在 **Nobø Ecohub** 集成上，选择三点菜单 {% icon "mdi:dots-vertical" %} 并选择**重新配置**。
3. 输入新的 IP 地址。
4. 选择**提交**以保存。

## 配置选项

此集成提供了一个配置选项，您稍后可以在 {% my integrations title="**Settings** > **Devices & services**" %} 中通过选择 Nobø Ecohub 条目上的**配置**来更改它：

{% configuration_basic %}
Override type:
  description: "控制当您更改区域的预设或触发全局覆盖时，覆盖保持活动状态的时长。选择**Constant**可保持覆盖直到您手动清除，或选择**Now**以在下次周配置文件切换时结束覆盖（与 Nobø Energy 应用中的时长**Now**相同）。默认值为**Constant**。"
{% endconfiguration_basic %}

## 支持的功能

此集成为集线器中的每个区域创建实体，为集线器本身创建一个全局覆盖选择器，并为每个报告温度的 Nobø Switch 和恒温器创建温度传感器。每个区域还会获得一个开关，用于将其排除在全局覆盖之外。

### 气候实体

集线器中的每个区域都呈现为一个气候（climate）实体。您可以使用它设置 HVAC 模式、更改预设以及调整节能和舒适目标温度。

- **HVAC 模式**：
  - **Auto**：区域遵循活动的周配置文件。预设反映区域当前所处的状态。
  - **Heat**：区域被覆盖，并保持在所选预设（外出、节能或舒适）中，直到覆盖结束。
  - **Off**：仅当当前周配置文件将区域设置为关闭时显示。您无法手动选择此模式。请参阅[将区域完全关闭](#turning-a-zone-fully-off)。
- **预设**：**None**、**Comfort**、**Eco** 和 **Away**。在 **Away** 中，设定点固定为 7°C 以防冻，无法更改，并且区域中的任何开/关接收器都会被关闭。
- **目标温度**：节能（低）和舒适（高）设定点，介于 7°C 和 30°C 之间，步长为 1°C。您可以在任何区域上更改这些设定点，但只有当该区域包含支持远程控制其节能或舒适温度的恒温器时，新值才会生效。

HVAC 模式和预设是相互关联的，因此更改其中一个会更新另一个：

- 选择 **Away**、**Eco** 或 **Comfort** 预设会将 HVAC 模式切换为 **Heat**。
- 选择预设 **None** 会将 HVAC 模式切换为 **Auto**，并将预设更新为与活动的周配置文件相匹配。
- 选择 HVAC 模式 **Auto** 会清除覆盖，并将预设更新为与活动的周配置文件相匹配。
- 选择 HVAC 模式 **Heat** 会将预设设置为 **Comfort**。

### 选择器实体

- **周配置文件**：每个区域一个。让您可以更改哪个周配置文件处于活动状态。周配置文件必须在 Nobø Energy 移动应用中创建和编辑。选择器会列出集线器当前已知的配置文件。
- **全局覆盖**：每个集线器一个。将每个区域覆盖为所选预设，但开启了**禁用全局覆盖**的区域除外。可用选项为 **None**、**Away**、**Eco** 和 **Comfort**。全局覆盖使用与预设更改相同的覆盖类型。

### 传感器实体

- **温度**：每个报告温度的设备一个，例如 Nobø Switch (SW4) 或带有温度传感器的恒温器。读数以摄氏度为单位。如果设备已关联到某个区域，则相同的温度也会显示在该区域的气候实体上作为当前温度。

### 开关实体

- **禁用全局覆盖**：每个区域一个。此配置实体控制该区域是否响应集线器的**全局覆盖**选择器。开启时，区域会忽略全局覆盖，并继续遵循其自己的周配置文件和预设；关闭时，区域会遵循全局覆盖。这对应于 Nobø Energy 移动应用中该区域的**禁用全局覆盖**设置。

## 示例

使用此集成的一些实用方法：

- 当没人在家时激活外出模式：使用您的家庭和外出分组或人员{% term entity %}的状态更改作为触发器，并让自动化在全局覆盖选择器上选择 **Away**。当有人回家时，将全局覆盖改回 **None**，以再次遵循正常的周配置文件。
- 到达前预热：当您开始驾车前往小屋时，将相关区域设置为预设 **Comfort**。到达后，将它们切换回预设 **None**，让周配置文件再次接管。
- 当热泵可以承担负荷时暂停供暖：当您的热泵产生足够的热量时，将 Nobø 区域切换到预设 **Eco**，以避免重复供暖。当热泵停止时切换回 **None**。
- 在仪表盘上显示房间温度：将来自 Nobø Switch 的温度传感器添加到仪表盘中，与其他房间传感器一起，以便一目了然地关注每个区域。

### 使用全局覆盖跟随在家状态

这对自动化在所有人离开家时将全局覆盖设置为 **Away**，并在第一个人回家时再次清除它，使每个区域回到其正常的周配置文件。将 `group.family` 替换为您自己的在家状态分组或人员{% term entity %}，并将 `select.my_eco_hub_global_override` 替换为您集线器的全局覆盖选择器的名称。

{% example %}
automation: |
  - alias: "Nobø: set away when everyone leaves"
    triggers:
      - trigger: state
        entity_id: group.family
        from: "home"
    actions:
      - action: select.select_option
        target:
          entity_id: select.my_eco_hub_global_override
        data:
          option: "away"
  - alias: "Nobø: clear away when someone comes home"
    triggers:
      - trigger: state
        entity_id: group.family
        to: "home"
    actions:
      - action: select.select_option
        target:
          entity_id: select.my_eco_hub_global_override
        data:
          option: "none"
{% endexample %}

### 将区域完全关闭

Nobø 系统不提供关闭预设，因为外出预设兼作防冻保护，并固定在 7°C。要将区域完全关闭，例如在供暖季之外或小屋长时间无人时，请使用专用的周配置文件：

1. 在 Nobø Energy 移动应用中，创建一个新的周配置文件，并将每一天设置为关闭状态。
2. 要关闭某个区域，请将该区域切换到新的周配置文件。您可以通过更改该区域的**周配置文件**选择器实体在 Home Assistant 中完成此操作。
3. 要重新开启该区域，请切换回您的正常周配置文件。

要将其自动化，请对该区域的周配置文件选择器使用 `select.select_option` 动作。将 `select.cabin_week_profile` 替换为您区域的周配置文件选择器，并将 `Off` 替换为您在 Nobø Energy 应用中创建的配置文件的确切名称。

{% example %}
action: |
  - action: select.select_option
    target:
      entity_id: select.cabin_week_profile
    data:
      option: "Off"
{% endexample %}

当活动的周配置文件使区域保持关闭时，该区域的气候实体会显示 HVAC 模式 **Off**。区域中的开/关接收器会被关闭，带有自己恒温器的加热器不再由集线器控制。

有关周配置文件的更多背景信息，请参阅 [Nobø Ecohub 手册](https://help.nobo.no/en/user-manual/before-you-start/what-is-a-weekly-program/)。

## 数据更新

此集成使用到您的 Nobø Ecohub 的本地推送连接。当您设置此集成时，Home Assistant 会打开一个到集线器的持久 TCP 连接，并注册以接收实时更新。在集线器上进行的任何更改——例如，当周配置文件更改状态时、当 Nobø Switch 报告的温度发生变化时，或当有人按下 Nobø Switch 时——都会在几秒钟内推送到 Home Assistant。

当活动的周配置文件从一个计划状态移动到下一个时，区域的当前预设也可能自行更改。集线器不会为此发送事件。为了保持区域预设的准确性，该集成每 60 秒根据时钟重新检查一次活动的周配置文件。此检查是本地的，不会给集线器增加任何流量。

如果与集线器的连接丢失，例如因为集线器的 IP 地址已更改，该集成会尝试使用 UDP 广播在您的本地网络上重新发现集线器，并在再次找到集线器时自动重新连接。此重新发现仅在 Home Assistant 和集线器位于同一网络段时才有效。

## 已知限制

此集成无法管理您的 Nobø 系统的配置。以下操作必须在 Nobø Energy 移动应用中完成：

- 注册或注销 Nobø 设备：加热器、开/关接收器和 Nobø Switch 必须在 Nobø Energy 应用中与集线器配对和移除。
- 创建或删除区域：区域（包括其名称以及哪些设备属于它们）在 Nobø Energy 应用中定义。
- 创建、更新或删除周配置文件：周配置文件计划只能在 Nobø Energy 应用中编辑。在 Home Assistant 中，您只能选择某个区域当前激活的现有配置文件。

## 故障排除

### 设置失败，提示“无法连接 - 请检查序列号”

集线器在网络上可达，但它拒绝了您输入的序列号。请重新检查集线器背面标签上序列号的最后 3 位数字，然后重试。如果您是手动设置集线器的，还请检查完整的 12 位序列号是否匹配。

### 设置失败，提示“无法连接 - 请检查 IP 地址”

Home Assistant 无法打开到您输入的 IP 地址的连接。请确保：

- 集线器已通电并连接到您的网络。
- IP 地址正确。要确认集线器可达，请检查 {% my logs title="**Settings** > **System** > **Logs**" %} 中的连接错误，或从网络上的另一台设备 ping 集线器的 IP 地址。
- 没有防火墙规则阻止 Home Assistant 与集线器之间的流量，尤其是当集线器位于不同的 VLAN 上时。

### 集线器在 IP 地址更改后变为不可用

当集成无法访问存储的 IP 地址时，它会尝试自动重新发现集线器。这使用仅在相同网络段上有效的 UDP 广播。

- 如果 Home Assistant 和集线器在同一网络上，集成通常会自行获取新的 IP 地址。
- 如果集线器在不同的网络上，重新发现无法到达它。在这种情况下，请使用[重新配置](#reconfiguration)更新存储的地址。

为避免此问题，请在路由器上为集线器分配静态 IP 地址或 DHCP 保留。

### 设置目标温度似乎没有任何效果

节能和舒适设定点总是会更新，但它们仅在包含支持远程控制温度设定点的恒温器的区域上生效。仅包含开/关接收器或不支持此功能的加热器的区域会继续遵循其自己的温度设置，并忽略新的设定点。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
