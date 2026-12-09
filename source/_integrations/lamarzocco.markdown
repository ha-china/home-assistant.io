---
description: 将您的 La Marzocco 咖啡机与 Home Assistant 集成的说明。
ha_release: 2024.2
ha_domain: lamarzocco
---

此{% term integration %}通过调用 La Marzocco 云端 API 与 [La Marzocco](https://lamarzocco.com/it/en/) 咖啡机进行交互。

如果您的 Home Assistant 主机可以执行 [DHCP 发现](/home-assistant/integrations/dhcp/)，您的咖啡机将被自动发现。否则，如果您的咖啡机在 Home Assistant 主机的蓝牙范围内，并且 [Bluetooth](/home-assistant/integrations/bluetooth) 集成已完全加载，咖啡机也会被发现。

## 前提条件

- 要能够在 Home Assistant 中配置您的咖啡机，您需要先使用官方 La Marzocco 应用将咖啡机添加到您的账户中。
- 仅支持使用用户名和密码登录。如果您目前使用的是社交账号登录，则需要创建一个新的 La Marzocco 账户并将您的咖啡机转移到该账户，才能使用此集成。


{% include integrations/config_flow.md %}

{% configuration_basic %}
Username:
  description: "您用于登录 La Marzocco 应用的用户名。"
Password:
  description: "您用于登录 La Marzocco 应用的密码。"
{% endconfiguration_basic %}

{% include integrations/option_flow.md %}

{% configuration_basic %}
Use Bluetooth:
  description: 允许您手动禁用与咖啡机的蓝牙通信（如果可用）。这可用于避免较长的超时，例如当您的咖啡机只是偶尔在范围内时。
Offline mode:
  description: 允许您手动启用离线模式。需要使用蓝牙。另请参阅[数据更新](#data-updates)。
{% endconfiguration_basic %}

## 数据更新

默认情况下，此集成会从云端接收关于其总体状态的推送更新。如果无法实现，它将每 15 秒向云端查询一次咖啡机的一般信息，每 15 分钟查询一次新统计数据，每 30 分钟查询一次更新的日程安排，每 8 小时查询一次固件更新。

如果您的主机拥有蓝牙适配器，并且您的咖啡机在范围内，集成可以通过蓝牙请求更新。集成将始终优先尝试通过蓝牙发送命令。如果咖啡机已开机，蓝牙连接将保持活跃，以便为**冲煮进行中**传感器启用实时更新。

还有一种“仅蓝牙”模式。当无法访问互联网时，或者当您启用**离线模式**选项时，此蓝牙模式会自动启动。
在**离线模式**下，大多数实体将变为不可用。只有下表（[可用平台与实体](#available-platforms--entities)）中标记有 <iconify-icon inline title="Bluetooth" icon="material-symbols:bluetooth"></iconify-icon> 的实体才会保持可用。在**离线模式**下，Home Assistant 每 60 秒向您的咖啡机请求一次更新。

# 可用平台与实体

{% icon "material-symbols:cloud-outline" title="La Marzocco Cloud" %} = La Marzocco 云端
<iconify-icon inline title="Bluetooth" icon="material-symbols:bluetooth"></iconify-icon> = 蓝牙

## 按钮

| 按钮名称 | 描述 | 可用的机型 | 可通过以下方式控制 |
|-------------|-------------| ---------------------- | -------------------- |
| **开始反冲洗** | 在您的咖啡机上启动反冲洗过程。激活后您有 15 秒的时间来扳动冲煮杆。 | `all` | {% icon "material-symbols:cloud-outline" title="La Marzocco Cloud" %} | 


## 数字

| 数字名称 | 描述 | 可用的机型 | 可通过以下方式控制 | 备注 |
|-------------|-------------| ---------------------- |--------------------- | ------- |
| **咖啡目标温度** | 咖啡锅炉设置的温度 | `all` | {% icon "material-symbols:cloud-outline" title="La Marzocco Cloud" %} <iconify-icon inline title="Bluetooth" icon="material-symbols:bluetooth"></iconify-icon> | - |
| **蒸汽目标温度** | 蒸汽锅炉设置的温度 | `GS3 AV`, `GS3 MP` | {% icon "material-symbols:cloud-outline" title="La Marzocco Cloud" %} <iconify-icon inline title="Bluetooth" icon="material-symbols:bluetooth"></iconify-icon> | - |
| **智能待机时间** | 咖啡机自动进入待机状态的时间（如果已启用） | `all` | {% icon "material-symbols:cloud-outline" title="La Marzocco Cloud" %} | - |
| **预浸泡时间** | 预浸泡的持续时间 | `Linea Micra`, `Linea Mini`, `Linea Mini R` | {% icon "material-symbols:cloud-outline" title="La Marzocco Cloud" %} | 仅当咖啡机处于 `Preinfusion` 模式时可用 |
| **预冲煮开启时间** | 预冲煮开启的持续时间 | `Linea Micra`, `Linea Mini`, `Linea Mini R` | {% icon "material-symbols:cloud-outline" title="La Marzocco Cloud" %} | 仅当咖啡机处于 `Prebrew` 模式时可用 |
| **预冲煮关闭时间** | 预冲煮等待的持续时间 | `Linea Micra`, `Linea Mini`, `Linea Mini R` | {% icon "material-symbols:cloud-outline" title="La Marzocco Cloud" %} | 仅当咖啡机处于 `Prebrew` 模式时可用 |
| **按重量冲煮 剂量 1** | 按重量冲煮时，咖啡机在*剂量 1*下停止的重量 | `Linea Mini`, `Linea Mini R` | {% icon "material-symbols:cloud-outline" title="La Marzocco Cloud" %} | 仅当咖啡机与电子秤配对时可用 |
| **按重量冲煮 剂量 2** | 按重量冲煮时，咖啡机在*剂量 2*下停止的重量 | `Linea Mini`, `Linea Mini R` | {% icon "material-symbols:cloud-outline" title="La Marzocco Cloud" %} | 仅当咖啡机与电子秤配对时可用 |


## 开关

| 开关名称 | 描述 | 可用的机型 | 可通过以下方式控制 |
|-------------|-------------| ---------------------- | -------------------- |
| **主开关**      | 允许您开启/关闭咖啡机 | `all` | {% icon "material-symbols:cloud-outline" title="La Marzocco Cloud" %} <iconify-icon inline title="Bluetooth" icon="material-symbols:bluetooth"></iconify-icon> |
| **蒸汽锅炉** | 允许您启用/禁用蒸汽锅炉 | `all` | {% icon "material-symbols:cloud-outline" title="La Marzocco Cloud" %} |
| **智能待机已启用** | 智能待机是否开启（咖啡机将在给定时间后自动进入待机状态） | `all` | {% icon "material-symbols:cloud-outline" title="La Marzocco Cloud" %} <iconify-icon inline title="Bluetooth" icon="material-symbols:bluetooth"></iconify-icon> |

## 二元传感器

| 二元传感器名称 | 描述 | 可用的机型 |  可从以下位置获取 | 备注 |
|------------------- |-------------| ---------------------- | ----------------- | ------- |
| **水箱已空** | 指示水箱是否需要加水。 | `all` | {% icon "material-symbols:cloud-outline" title="La Marzocco Cloud" %} | - |
| **冲煮进行中** | 当您正在制作咖啡时为开启状态。 | `all` | {% icon "material-symbols:cloud-outline" title="La Marzocco Cloud" %} <iconify-icon inline title="Bluetooth" icon="material-symbols:bluetooth"></iconify-icon> | - |
| **反冲洗已启用** | 当您启动了反冲洗过程时为开启状态。 | `all` | {% icon "material-symbols:cloud-outline" title="La Marzocco Cloud" %}| - |
| **WebSocket 已连接** | 跟踪您与云端 WebSocket 的连接以获取实时更新。 | `all` | {% icon "material-symbols:cloud-outline" title="La Marzocco Cloud" %}| [默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。 |
| **蓝牙已连接** | 跟踪您通过蓝牙的连接以获取本地更新。 | `all` | <iconify-icon inline title="Bluetooth" icon="material-symbols:bluetooth"></iconify-icon> | [默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。 |

## 传感器

| 传感器名称 | 描述 | 可用的机型 |  可从以下位置获取 | 备注 |
|------------------- |-------------| ---------------------- | ----------------- | ------- |
| **咖啡锅炉就绪时间** | 指示咖啡锅炉何时可以开始冲煮。 | `all` | {% icon "material-symbols:cloud-outline" title="La Marzocco Cloud" %} | - |
| **蒸汽锅炉就绪时间** | 指示蒸汽锅炉何时可以开始冲煮。 | `all` | {% icon "material-symbols:cloud-outline" title="La Marzocco Cloud" %} | - |
| **冲煮开始时间** | 如果有冲煮正在进行，则显示该次冲煮的确切开始时间。 | `all` | {% icon "material-symbols:cloud-outline" title="La Marzocco Cloud" %} | - |
| **制作咖啡总数** | 总共制作了多少杯咖啡。 | `all` | {% icon "material-symbols:cloud-outline" title="La Marzocco Cloud" %} | - |
| **冲洗总次数** | 咖啡机冲洗了多少次。 | `all` | {% icon "material-symbols:cloud-outline" title="La Marzocco Cloud" %} | - |
| **上次清洁时间** | 指示咖啡机上次使用**反冲洗**进行清洁的时间。 | `all` | {% icon "material-symbols:cloud-outline" title="La Marzocco Cloud" %} | - |

## 更新

| 更新名称 | 描述 | 可用的机型 | 可从以下位置获取 |
|-------------|-------------| ---------------------- |---------------- | 
| **网关固件** | 网关的固件状态 |  `all` | {% icon "material-symbols:cloud-outline" title="La Marzocco Cloud" %} |
| **咖啡机固件** | 咖啡机的固件状态 |  `all` | {% icon "material-symbols:cloud-outline" title="La Marzocco Cloud" %} |

## 选择

| 选择名称 | 描述 | 选项 | 可用的机型 | 可通过以下方式控制 |
|-------------|-------------| --------| ---------------------- | -------------------- |
| **预冲煮/预浸泡模式** | 是使用预冲煮、预浸泡，还是都不使用 | `Disabled`, `Prebrew`, `Preinfusion` | `Linea Micra`, `Linea Mini`, `GS3 AV` | {% icon "material-symbols:cloud-outline" title="La Marzocco Cloud" %} |
| **蒸汽档位** | 蒸汽锅炉应运行的档位 | `1`,`2`,`3` | `Linea Micra`, `Linea Mini R` | {% icon "material-symbols:cloud-outline" title="La Marzocco Cloud" %} <iconify-icon inline title="Bluetooth" icon="material-symbols:bluetooth"></iconify-icon> |
| **智能待机模式** | 智能待机模式，决定从哪些事件开始计算待机计时器。 | `Last brewing`, `Power on` | `all` | {% icon "material-symbols:cloud-outline" title="La Marzocco Cloud" %} <iconify-icon inline title="Bluetooth" icon="material-symbols:bluetooth"></iconify-icon>  |
| **按重量冲煮剂量模式** | 选择您的咖啡机的按重量冲煮模式 | `Continuous`, `Dose 1`, `Dose 2` | `Linea Mini`, `Linea Mini R` | {% icon "material-symbols:cloud-outline" title="La Marzocco Cloud" %} |

## 日历

此集成为咖啡机的自动开/关日程安排公开了一个{% term calendar %}。它仅显示日程安排；您无法从日历中对日程安排进行更改。
日程安排将以循环方式显示：如果您将咖啡机设置为每周一 8:00 开机并在 9:00 关机，您的日历中将出现所有周一的事件。在您禁用了自动开/关功能的日子里，日历中不会出现事件。此外，如果您全局禁用了自动开/关功能（例如，通过“自动开/关”开关），日历中将没有任何事件。

## 支持的设备

目前，仅支持 **“Home”** 系列的设备：

- `Linea Mini`
- `Linea Mini R`
- `Linea Micra`
- `GS3 AV`
- `GS3 MP`

## 可能的使用场景

- 通过语音控制您的咖啡机，让您无需打开应用即可快速更改锅炉温度。
- 在冲煮开始时控制您的智能咖啡秤（去皮/计时器启动）。
- 在冲煮进行时打开咖啡机旁边的灯。

## 自动化

通过这些自动化示例开始使用。

### 咖啡机开机时打开蒸汽锅炉

我经常早上喝奶制品饮品，下午喝浓缩咖啡，但总是忘记重新打开蒸汽锅炉，因此这个自动化确保在咖啡机开机时蒸汽锅炉始终处于开启状态。

{% details "Example YAML configuration" %}

```yaml
alias: Turn steamboiler on when machine is turned on
description: Ensure the steamboiler is on, when the machine gets turned on
triggers:
  - trigger: state
    entity_id:
      - switch.mr000000
    from: "off"
    to: "on"
conditions:
  - condition: state
    entity_id: switch.mr000000_steam_boiler
    state: "off"
actions:
  - action: switch.turn_on
    target:
      entity_id: switch.mr000000_steam_boiler
    data: {}
mode: single

```
{% enddetails %}
  
## 已知限制

- 仅支持 La Marzocco 原生应用账户，不支持社交账号登录（Google、Apple 和微信）
- 目前只能查看在 La Marzocco Home 应用中配置的日程安排，而无法从 Home Assistant 编辑日程安排。当然，您可以在 Home Assistant 中构建原生自动化来实现相同的功能。

## 故障排除

{% details "Problem: Connection to machine is not possible" %}

检查 La Marzocco Home 应用，看看您是否能在那里连接到您的咖啡机。如果不能，请移除咖啡机并重新添加（按照 La Marzocco 应用中的说明操作）。
{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程。无需执行额外步骤。

{% include integrations/remove_device_service.md %}
