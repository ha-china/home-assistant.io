---
description: 如何将 iZone 气候控制设备与 Home Assistant 集成的说明。
ha_release: '0.100'
ha_domain: izone
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**iZone** {% term integration %} 集成可让您监控和控制本地的 [iZone](https://izone.com.au/) 管道式逆循环气候控制系统。iZone 是一个澳大利亚品牌，其系统在澳大利亚和新西兰销售。

使用它可以从 Home Assistant 控制您的空调及其每个区域。例如，您可以为每个房间按各自的日程设置目标温度和风量，在室外比室内更凉爽时切换到室外空气，或在区域传感器需要关注时收到通知。

## 支持的设备

任何配备管道式逆循环空调并安装了 iZone Smart Hub 的现有 iZone 机组都应该可以工作。Smart Hub 以前称为 CB bridge，有有线和无线两种版本。

## 不支持的设备

以下 iZone 产品不受该集成支持：

- iZone 灯光
- iZone 灌溉
- 不属于空调系统的其他 iZone 设备

## 前提条件

在设置集成之前，请确保：

- 您的 iZone 系统已安装 Smart Hub（有线或无线），并且 Smart Hub 已与您的 iZone 系统配对。
- Smart Hub 已连接到您的本地网络，并且 Home Assistant 可以访问它。要自动发现 Smart Hub，Home Assistant 和 Smart Hub 需要位于同一网段。详情请参阅[网络设置](#network-settings)。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Setup method:
  description: 选择 **Search for devices** 在本地网络上查找控制器，或选择 **Enter host** 输入 Smart Hub 的 IP 地址或主机名。
Host:
  description: 您的 Smart Hub 的地址。当您选择 **Enter host** 时，或当 **Search for devices** 未找到控制器时显示。
{% endconfiguration_basic %}

如果 **Search for devices** 未找到控制器，Home Assistant 会改为要求输入地址。当 Home Assistant 与 Smart Hub 之间的 UDP 发现流量被阻止时，请使用 **Enter host**。

{% tip %}
Smart Hub 也会为 Apple HomeKit 进行自我广播。因此，Home Assistant 可能会为同一个 Smart Hub 显示单独的 [HomeKit Device](/home-assistant/integrations/homekit_controller/) 发现。请设置 **iZone** 发现（或手动添加 iZone），并忽略 HomeKit Device 发现。HomeKit Device 途径无法为这些 Smart Hub 提供可用的气候控制。
{% endtip %}

## 多个 iZone 系统

如果您的本地网络上有多套 iZone 系统，iZone 集成会发现所有可用的控制器并在设置过程中显示它们。然后您可以选择要配置的控制器。

搜索期间发现的其他控制器将作为已发现的控制器变为可用。

若要将某个控制器排除在 Home Assistant 之外，请在其发现卡片上选择 **Ignore**。

## 网络设置

设置完成后，Home Assistant 通过 TCP 端口 `80` 上的 HTTP 控制 Smart Hub。您的 Home Assistant 主机必须能够通过 IP 地址或主机名在本地网络上访问 Smart Hub。

Home Assistant 使用 UDP 广播发现来查找 Smart Hub，无论是 **Search for devices** 还是运行期间。关于发现功能在运行期间的作用，请参阅[数据更新](#data-updates)。为了使发现功能可靠工作，Home Assistant 和 Smart Hub 通常需要位于同一本地网段，例如同一 VLAN。如果它们位于不同网段，标准路由通常是不够的。您的网络必须支持 UDP 广播中继、定向广播或类似功能，以便在网段之间转发此流量。

发现功能使用发往目标端口 `12107` 的出站 UDP 数据包，并在本地监听端口 `7005` 上的入站 UDP iZone 消息。该集成目前监听 `0.0.0.0` 并向本地 IPv4 广播地址发送发现请求，这不可配置。

如果 UDP 发现流量被阻止，您仍然可以通过选择 **Enter host** 并提供 Smart Hub 的 IP 地址或主机名来设置控制器，只要端口 `80` 上的 HTTP 可用即可。没有可用的 UDP 发现，Home Assistant 将无法自动找到新控制器或跟踪 IP 地址变化。

## 支持的功能

该集成为每个 iZone 控制器创建一个设备，并为其每个区域创建一个设备。

### 控制器

控制器气候实体控制空调机组：

- **模式**：**Off**、**Heat**、**Cool**、**Heat/Cool**、**Dry** 和 **Fan only**。**Heat/Cool** 是 iZone 的自动模式，机组会在制热和制冷之间进行选择。
- **风扇模式**：**Low**、**Medium**、**High**、**Top** 和 **Auto**。仅提供您的机组支持的风扇速度。
- **预设**：**Eco**，适用于配备 iSave 系统的机组，可将室外空气引入屋内。当 **Eco** 开启时，控制器显示 **Fan only**，且仅 **Off** 和 **Fan only** 可用。

该实体暴露一个 `supply_temperature` 属性。请改用 **Supply temperature** 传感器实体（见下文）。

#### 区域控制模式

在区域控制模式下，由某个区域而不是机组的回风传感器来驱动空调。每个带有温度传感器的区域都有自己的目标温度。根据系统设置，iZone 要么选择距离其目标最远的区域（zones 模式），要么始终使用被选为控制区域的区域（master 模式）。

Home Assistant 在控制器气候实体上镜像了这一点：

- 控制器的当前温度跟随控制区域的房间传感器。
- `control_zone_source` 属性包含控制区域的气候实体的实体 ID。
- 控制器没有目标温度。请改为在区域气候实体上设置目标温度。

当 iZone 选择不同的区域时，控制器的当前温度可能会跳变。

#### 回风传感器模式

在以下情况下，控制器使用机组的回风传感器，并且您在控制器上设置目标温度：

- 系统设置为回风传感器（RAS）模式。
- 系统处于 master 模式，且控制区域设置为机组本身。
- 某个气候控制（自动）区域没有房间温度读数，例如其传感器停止报告。当传感器再次报告时，控制器会切换回区域控制。

在此模式下，控制器的当前温度是回风温度，且 `control_zone_source` 属性不存在。

当 **Eco** 预设开启时，在两种模式下控制器的当前温度都是送风温度。

#### 旧版属性

控制器气候实体还具有 `control_zone`、`control_zone_name` 和 `control_zone_setpoint` 属性。对于新的自动化和仪表盘，请改用 `control_zone_source`。要获取控制区域的目标温度，请读取其指定的气候实体的 `temperature` 属性。

#### 传感器

该集成为每个控制器创建以下 {% term sensor %} 实体：

- **Supply temperature**：（诊断）从室内机组送入管道的空气温度。
- **Return temperature**：（诊断）返回室内机组的空气温度。

这些传感器始终报告机组管道温度。当不同区域控制系统时，它们不会改变。

### 区域

每个区域都有一个气候实体。iZone 区域有三种模式：关闭、打开和自动。这些模式映射到 Home Assistant 的 **Off**、**Fan only** 和 **Heat/Cool** 模式。只有带有温度传感器的气候控制区域才有自动模式，并且只有在区域处于自动模式时才能设置目标温度。

#### 区域风阀

每个区域都有以下与其风阀相关的实体：

- **Damper minimum**：（配置）风阀在最关闭时保持打开的程度，以百分比表示。您可以按 5% 的步长进行设置。
- **Damper maximum**：（配置）风阀在最打开时打开的程度，以百分比表示。您可以按 5% 的步长进行设置。
- **Damper position**：控制器正在将风阀驱动到的位置，以百分比表示。

如果您的安装人员在 iZone 控制器上锁定了风量调节，则 **Damper minimum** 和 **Damper maximum** 将不可用。如果仅锁定了最小风量，则只有 **Damper minimum** 不可用。

**Damper position** 仅为报告风阀位置的区域创建。有些系统不报告它并显示恒定的 50%，因此该实体默认禁用，除非至少有一个区域报告了不同的值。如果仍要使用它，请[启用该实体](/home-assistant/docs/configuration/customizing-devices/#disabling-or-enabling-an-entity)。

风阀位置是尽力而为的，有些控制器不能正确报告它。该值可能与区域模式不同。例如，控制器可能会短暂打开一个用作恒定或旁路的已关闭区域，并且在系统关闭几分钟后位置会降至 0。安装人员的平衡设置也可能将风阀限制在此处设置的最小值和最大值之外。

风阀位置不是风量的百分比，因为风量不会随风阀位置线性变化。

#### 无线区域传感器

带有无线温度传感器的区域具有以下 {% term sensor %} 实体：

- **RF signal**：（诊断）区域传感器的无线电信号强度，以百分比表示。该实体默认禁用。要使用它，请[启用该实体](/home-assistant/docs/configuration/customizing-devices/#disabling-or-enabling-an-entity)。
- **Battery**：（诊断）区域传感器的电池电量，以百分比表示。

iZone 控制器仅以粗略的步长报告这些值。RF 信号为 100%、50%、25% 或 0%，电池为 100%、50% 或 0%。RF 信号和电池传感器仅为带有无线传感器的区域创建，并且仅在您的 Smart Hub 报告这些值时才会创建。

#### 区域故障

区域可以具有以下 {% term "binary sensor" %} 实体，这些实体仅在您的 Smart Hub 报告相应故障状态时才会创建。当 iZone 控制器报告故障时，它们显示 **Problem**，否则显示 **OK**：

- **Damper fault**：（诊断）控制器报告区域风阀电机故障。
- **Sensor fault**：（诊断）控制器报告区域温度传感器故障。

**Sensor fault** 也仅为带有温度传感器的区域创建。较旧的 Smart Hub 不报告传感器故障。

{% include integrations/actions.md %}

## iZone 自动化示例

每个区域都有自己的气候实体，因此您可以分别对每个房间进行自动化。以下是一些帮助您入门的想法。

{% include docs/paste_yaml_tip.md %}

### 自动化：Eco 开启时打开所有区域

当 **Eco** 预设开启时，iSave 系统会将室外空气引入屋内。为了让室外空气分布到每个房间，请在 **Eco** 开启时打开所有区域。

- **触发器**：控制器预设更改为 **Eco**
- **动作**：将所有区域设置为 **Fan only**，这会打开它们

{% details "YAML example for opening all zones when Eco turns on" %}

{% example %}
automation: |
  alias: "Open all zones when Eco turns on"
  triggers:
    - trigger: state
      entity_id: climate.izone_controller
      attribute: preset_mode
      to: eco
  actions:
    - action: climate.set_hvac_mode
      target:
        entity_id:
          - climate.bedroom
          - climate.living_room
          - climate.office
      data:
        hvac_mode: fan_only
{% endexample %}

{% enddetails %}

### 自动化：区域传感器需要关注时收到通知

当无线区域传感器的电量不足，或 iZone 控制器报告区域传感器故障时，收到通知。这样，您可以在区域停止报告温度之前更换电池或检查传感器。

- **触发器**：
  - 某个区域的 **Battery** 传感器降至 50% 或以下
  - 某个区域的 **Sensor fault** 实体更改为 **Problem**
- **动作**：创建一个包含该实体名称的通知

{% details "YAML example for getting notified when a zone sensor needs attention" %}

{% example %}
automation: |
  alias: "Notify when an iZone zone sensor needs attention"
  triggers:
    # The battery only reports 100%, 50%, or 0%, so warn at 50%
    - trigger: numeric_state
      entity_id:
        - sensor.bedroom_battery
        - sensor.office_battery
      below: 51
    - trigger: state
      entity_id:
        - binary_sensor.bedroom_sensor_fault
        - binary_sensor.office_sensor_fault
      to: "on"
  actions:
    - action: persistent_notification.create
      data:
        title: "iZone zone sensor needs attention"
        message: "Check {{ trigger.to_state.name }}."
{% endexample %}

{% enddetails %}

### 自动化：按日程运行区域

使用[日程](/home-assistant/integrations/schedule/)辅助元素设置区域的使用时间，并从 UI 中更改时间而无需编辑自动化。当日程开启时，区域切换到气候控制并设置一个舒适的目标温度。当日程关闭时，区域关闭。

- **触发器**：日程开启或关闭
- **动作**：
  - 当日程开启时：将卧室区域设置为 **Heat/Cool**，然后将目标温度设置为 20 °C
  - 当日程关闭时：关闭卧室区域

{% details "YAML example for running a zone on a schedule" %}

{% example %}
automation: |
  alias: "Run the bedroom zone on a schedule"
  triggers:
    - trigger: state
      entity_id: schedule.bedroom
      to: "on"
      id: "start"
    - trigger: state
      entity_id: schedule.bedroom
      to: "off"
      id: "stop"
  actions:
    - choose:
        - conditions:
            - condition: trigger
              id: "start"
          sequence:
            # Set the mode first, because a closed zone has no target temperature
            - action: climate.set_hvac_mode
              target:
                entity_id: climate.bedroom
              data:
                hvac_mode: heat_cool
            - action: climate.set_temperature
              target:
                entity_id: climate.bedroom
              data:
                temperature: 20
        - conditions:
            - condition: trigger
              id: "stop"
          sequence:
            - action: climate.turn_off
              target:
                entity_id: climate.bedroom
{% endexample %}

{% enddetails %}

## 数据更新

该集成每 25 秒 {% term polling polls %} 一次每个 iZone 控制器。当您从 Home Assistant 更改设置时，新状态会立即显示。使用 iZone 应用程序或在 iZone 触摸屏上所做的更改会在下次更新时显示。

该集成监听 iZone UDP 发现消息。这些消息让 Home Assistant 能够找到新的 Smart Hub，并跟踪获得新 IP 地址的 Smart Hub。如果某个 Smart Hub 停止响应，Home Assistant 会发送发现请求以在新地址查找它。关于发现功能对您网络的要求，请参阅[网络设置](#network-settings)。

如果您的 iZone 安装发生变化，例如安装人员添加或移除了区域，该集成会自动重新加载以获取更改。不再存在的区域的设备将被移除。

## 已知限制

iZone 系统硬件有以下限制：

- iZone 系统接受以 0.5 °C 为步长的目标温度，以及以 5% 为步长的风阀最小值和最大值。
- 风阀位置是尽力而为的，有些 iZone 控制器不能正确报告它。详情请参阅[区域风阀](#zone-dampers)。
- iZone 控制器以粗略的步长报告无线传感器信号强度和电池电量。
- iZone 发现使用 UDP 广播，没有广播中继就无法跨越网段。位于不同网段（例如另一个 VLAN）的 Smart Hub 不会被发现。您仍然可以通过 **Enter host** 添加它，但 Home Assistant 不会跟踪 IP 地址变化。
- Smart Hub 也会为 Apple HomeKit 进行自我广播，因此它们也会显示为 HomeKit Device 发现。该途径无法提供可用的气候控制，因此请改用 iZone 集成。

## 故障排除

{% details "Search for devices doesn't find the controller" %}

### 症状：“网络上未找到设备”

当您选择 **Search for devices** 时，Home Assistant 未找到您的 iZone 控制器，而是要求输入 Smart Hub 地址。

#### 描述

Home Assistant 通过 UDP 广播查找 Smart Hub。广播没有到达 Smart Hub，或者其回复没有到达 Home Assistant。这通常发生在 Home Assistant 和 Smart Hub 位于不同网段（例如不同 VLAN）时，或者防火墙阻止了 UDP 端口时。

#### 解决方法

1. 确保 Smart Hub 已通电并连接到您的网络。
2. 在 **Host** 字段中输入 Smart Hub 的 IP 地址或主机名。您可以在路由器的已连接设备列表中找到该地址。
3. 要使用发现功能，请将 Home Assistant 和 Smart Hub 放在同一网段上，或设置 UDP 广播中继。关于发现功能使用的端口，请参阅[网络设置](#network-settings)。

{% enddetails %}

{% details "Home Assistant can't connect to the Smart Hub address" %}

### 症状：“连接失败”

当您在 **Host** 字段中输入 Smart Hub 地址时，表单显示“Failed to connect”消息。

#### 描述

Home Assistant 无法通过 TCP 端口 `80` 上的 HTTP 访问您输入的地址处的 Smart Hub。

#### 解决方法

1. 检查地址是否正确。如果您的路由器分配了新地址，Smart Hub 的地址可能会改变。
2. 确保 Smart Hub 已通电并连接到您的网络。
3. 确保没有防火墙阻止 Home Assistant 与 Smart Hub 之间的 TCP 端口 `80`。

为防止地址变化，请在路由器中为 Smart Hub 保留一个 IP 地址。

{% enddetails %}

{% details "The Smart Hub isn't paired" %}

### 症状：“此 iZone Smart Hub 未与空调配对”

当您设置集成时，表单显示“此 iZone Smart Hub 未与空调配对”消息，或集成条目显示错误“iZone Smart Hub 未与空调配对”。

#### 描述

Smart Hub 在您的网络上，但它未连接到 iZone 系统。

#### 解决方法

1. 将 Smart Hub 与您的 iZone 系统配对。有关说明，请参阅您的 iZone 系统手册、[iZone FAQ](https://izone.com.au/faqs/)，或咨询您的安装人员。
2. 重新设置集成。如果集成条目显示错误，请从其三点 {% icon "mdi:dots-vertical" %} 菜单中重新加载它。

{% enddetails %}

{% details "Entities are unavailable" %}

### 症状：iZone 实体不可用，或集成不断重试设置

iZone 控制器的所有实体都不可用，或集成条目显示它正在重试设置。

#### 描述

Home Assistant 无法获取 iZone 系统的状态。要么 Smart Hub 没有响应，要么 Smart Hub 有响应但报告 iZone 系统处于离线状态。这可能在 Smart Hub 或空调机组断电时发生，或在 Smart Hub 失去网络连接时发生。

#### 解决方法

1. 确保 Smart Hub 已通电并连接到您的网络。
2. 确保空调机组和 iZone 触摸屏有电。
3. 等待下次更新。Home Assistant 会持续重试，当系统响应时实体会再次变为可用。

如果 Smart Hub 获得了新的 IP 地址且 UDP 发现无法访问它，Home Assistant 将无法再次找到它。请确保发现功能正常工作，如[网络设置](#network-settings)中所述，或在路由器中为 Smart Hub 保留一个 IP 地址。

{% enddetails %}

### 诊断

iZone {% term integration %} 集成提供诊断信息以帮助排除故障。下载内容包括：

- 已脱敏的配置条目数据
- 发现服务的快照（当它正在运行时）
- 控制器状态的快照

主机名和 IP 地址在文件中已脱敏。

要下载诊断信息：

1. 转到 {% my integrations title="**Settings** > **Devices & services**" %}。
2. 选择 **iZone** 集成。
3. 打开集成条目上的三点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **Download diagnostics**。

报告问题时请附上下载的文件。更多信息，请参阅[下载诊断信息](/home-assistant/docs/configuration/troubleshooting/#download-diagnostics)。

### 调试日志

要收集有关问题的更多详细信息，请开启调试日志：

1. 转到 {% my integrations title="**Settings** > **Devices & services**" %}。
2. 选择 **iZone** 集成。
3. 打开三点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **Enable debug logging**。
4. 复现该问题。
5. 再次打开三点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **Disable debug logging**。您的浏览器将下载日志文件。

报告问题时请附上日志文件。更多信息，请参阅[启用调试日志](/home-assistant/docs/configuration/troubleshooting/#enabling-debug-logging)。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
