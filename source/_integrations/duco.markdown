---
description: 关于如何将 Duco 通风系统集成到 Home Assistant 的说明。
ha_release: 2026.5
ha_domain: duco
---

**Duco** {% term integration %} 可让您从 Home Assistant 监控和控制 [Duco](https://www.duco.eu/) 按需控制通风（DCV）系统。Duco 生产用于住宅建筑的通风箱，可根据 CO₂ 和湿度传感器调节空气质量。此集成通过您的家庭网络与 Duco 箱进行本地通信，无需云连接。

## 支持的设备

此集成通过 Wi-Fi 或以太网，使用 **DUCO Connectivity Board**（货号 0000-4810）的本地 REST API 与其通信。

要设置此集成，您的 Duco 系统必须提供公共 API 版本 2.1 或更高版本的 DUCO Connectivity Board API。

硬件版本：

- **DUCO Connectivity Board 1.0**：支持
- **DUCO Connectivity Board 2.0**：支持

已验证的 DucoBox 型号：

- DucoBox Silent
- DucoBox Focus
- DucoBox Energy

使用 Communication Board V1 的旧版 Duco 系统不受支持，因为它们不提供所需的 API 接口。

其他提供公共 API 版本 2.1 或更高版本的 Duco 系统也可以设置。当前集成已在上述型号上验证了基本功能，但某些特定于型号的传感器仍未在 Home Assistant 中提供，尤其是在 DucoBox Energy 系统上。

### 支持的节点类型

支持以下节点类型：

- **BOX**：主通风箱；提供风扇控制、通风状态选择、通风状态、目标风量水平、状态结束时间、空气温度和 Wi-Fi 信号强度。具有滤网计时器的型号还提供滤网剩余时间传感器。具有旁通供气目标的型号会为系统报告的每个区域提供温度控制。
- **BSCO2**：直接连接到 DucoBox 电路板的 CO₂ 传感器模块；提供 CO₂ 浓度和 CO₂ 空气质量指数。
- **UCCO2**：壁挂式 CO₂ 传感器单元；提供 CO₂ 浓度和 CO₂ 空气质量指数。
- **BSRH**：安装在 DucoBox 管道入口处、通过线缆直接连接到电路板的湿度传感器模块；提供相对湿度和湿度空气质量指数。
- **UCRH**：无线湿度传感器模块；提供相对湿度和湿度空气质量指数。
- **VLV**、**VLVRH**、**VLVVOC**、**VLVCO2** 和 **VLVCO2RH**：阀门执行器系列。这些节点提供通风状态、目标风量水平、状态结束时间，并且在固件为该节点声明支持时，还提供通风状态选择。RH 和 CO₂ 变体还会提供其支持的传感器实体。
- **EAV**、**EAVRH**、**EAVVOC** 和 **EAVCO2**：排风阀系列。这些节点提供与受支持的阀门执行器系列相同的通风相关实体。RH 和 CO₂ 变体还会提供其支持的传感器实体。

### 不支持的节点类型

以下节点类型可以被发现，但目前不会作为实体呈现：

- **UC**：通用控制单元（不提供传感器数据）
- **UCBAT**：电池供电的传感器模块

Home Assistant 会忽略不支持的节点类型，直到添加支持为止。所有受支持的节点都会继续正常工作。

## 前提条件

- 一台配备 DUCO Connectivity Board 并连接到本地网络的 Duco 通风箱。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "您本地网络上 DUCO Connectivity Board 的 IP 地址或主机名，例如 `192.168.1.10`。仅在手动设置集成时需要。"
{% endconfiguration_basic %}

## 支持的功能

每个受支持的节点在 Home Assistant 中都会显示为连接到主通风箱的独立设备。以下各节介绍 Home Assistant 为这些受支持的节点类型创建哪些实体。

### 风扇

主通风箱上的风扇实体可让您控制通风速度。您可以将速度设置为百分比，或切换回自动模式。

当您希望使用 Home Assistant 基于百分比的风扇控制时，请使用风扇。如果您想改为选择特定的 Duco 通风状态代码，请使用提供该功能的节点上的通风状态选择。

风扇始终开启。不支持关闭风扇。

将速度百分比设置为 33%、66% 或 100% 会激活无时间限制的持续覆盖。将其设置为 0% 会清除覆盖并将控制权交还给 Duco：

- **速度 0%**：清除覆盖并返回自动模式。
- **速度 33%**：持续低速覆盖。
- **速度 66%**：持续中速覆盖。
- **速度 100%**：持续高速覆盖。
- **自动预设**：与速度 0% 相同。清除覆盖并返回自动模式。

当连接的壁挂单元（例如 UCCO2）在 Duco 箱上触发定时速度覆盖时，Home Assistant 会将当前通风水平反映为百分比。这些定时状态无法从 Home Assistant 设置；写入速度始终使用永久手动模式（无时间限制的持续覆盖）。

{% note %}
百分比 33%、66% 和 100% 是 Home Assistant 风扇界面中使用的抽象速度级别，并不匹配 Duco 固件中配置的实际风量百分比。要查看实际风量目标，请使用 **Target flow level** 传感器。
{% endnote %}

### 选择

通风状态选择可用于主通风箱（BOX）以及受支持的阀门或排风节点（当该节点声明支持可选择的通风状态时）。它可让您选择系统提供的 Duco 通风状态代码，例如 `AUTO`、`CNT1`、`CNT2`、`CNT3`、`MAN1`、`MAN2`、`MAN3` 或 `EMPT`。

Home Assistant 仅显示您的 Duco 系统针对该特定节点提供的选项，因此可用选项可能因型号、节点类型或固件而异。更改选项后，Home Assistant 会从箱刷新状态，并显示箱报告的状态。

### 数字

#### 旁通供气目标温度

某些 Duco 系统提供旁通供气目标温度。当可用时，Home Assistant 会为您的 Duco 系统报告的每个区域创建一个数字实体。您可以使用这些实体，以您配置的温度单位查看和设置目标温度。可用范围和增量来自您的 Duco 系统。

如果您的 Duco 系统未提供某个区域的目标值，Home Assistant 不会创建相关的数字实体。

### 开关

**Identify** 开关可让您为特定 Duco 节点激活或停用识别功能。Home Assistant 仅对通过 Duco API 声明支持开/关识别操作的节点创建此开关。

### 传感器

根据节点类型，会为每个节点创建以下传感器实体：

#### 空气温度

当 Duco 系统提供这些值时，可用于主通风箱（BOX）。这些传感器以摄氏度显示以下温度：

- **室外空气温度**：从室外进入通风箱的空气。
- **送风温度**：从通风箱送入您家中的空气。
- **排风温度**：从您家中抽入通风箱的空气。
- **废气温度**：从通风箱排到室外的空气。

#### 目标风量水平

可用于主通风箱（BOX）以及具有通风数据的受支持阀门或排风节点系列。以百分比（0–100%）显示 Duco 箱报告的实际风量目标。此值反映 Duco 固件中配置的实际风量。在主通风箱上，它可能与风扇实体中显示的抽象速度级别（33%、66% 或 100%）不同。例如，如果您的 Duco 系统配置的手动速度级别为 15%、30% 和 100%，此传感器会显示这些值。

#### 通风状态

可用于主通风箱（BOX）以及具有通风数据的受支持阀门或排风节点系列。使用设备和应用显示的 Duco 状态代码显示通风状态，而不是具有固定含义的友好标签。

此传感器为只读。要从 Home Assistant 选择特定的 Duco 状态代码，请使用通风状态选择。

常见值包括：

- `AUTO`：自动模式。
- `AUT1`、`AUT2`、`AUT3`：自动模式下当前正以低、中或高风量运行。
- `CNT1`、`CNT2`、`CNT3`：持续低、中或高速覆盖。
- `MAN1`、`MAN2`、`MAN3`：定时手动低、中或高速覆盖。
- `EMPT`：空房模式。

`CNT` 状态为持续覆盖。

`MAN` 状态为定时覆盖，但定时器时长在 Duco 系统上配置，并不编码在原始状态值本身中。某些系统还可能针对定时手动模式报告类似 `MAN1x2` 或 `MAN1x3` 的兼容性值。

要查看定时状态何时结束，请使用 [状态结束时间](#state-end-time) 传感器。

#### 状态结束时间

可用于主通风箱（BOX）以及具有通风数据的受支持阀门或排风节点系列。显示当前定时通风状态结束的时间。没有活动定时器时，此传感器不可用。

#### 滤网剩余时间

可用于通过本地 API 提供滤网计时器的 Duco 箱型号。以天为单位显示滤网剩余寿命。

在不提供滤网计时器的型号上，不会创建此传感器。

#### CO₂ 浓度

可用于 CO₂ 传感器模块和内置 CO₂ 传感器的阀门执行器。以百万分率（ppm）显示当前 CO₂ 浓度。

#### 湿度

可用于 [支持的节点类型](#supported-node-types) 中列出的、内置湿度传感器的受支持节点类型。以百分比显示当前相对湿度。

#### CO₂ 空气质量指数

可用于 CO₂ 传感器模块和内置 CO₂ 传感器的阀门执行器。以百分比（0–100%）显示 CO₂ 空气质量评分。此实体[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。

CO₂ 的室内空气质量范围：

- 90–100%：非常好
- 75–85%：良好
- 50–70%：暂时可接受
- 35–45%：差

#### 湿度空气质量指数

可用于 [支持的节点类型](#supported-node-types) 中列出的、内置湿度传感器的受支持节点类型。以百分比（0–100%）显示湿度空气质量评分。此实体默认禁用。

湿度的室内空气质量范围：

- 95–100%：非常好
- 65–90%：良好
- 35–50%：暂时可接受
- 5–20%：差

#### 诊断实体

以下诊断实体可能可用于主通风箱（BOX），具体取决于您的型号和固件：

- **Ventilation**：指示通风子系统是否报告问题。
- **Filter**：指示滤网子系统是否报告问题。
- **Ventilation cooling**：指示通风冷却子系统是否报告问题。此实体默认禁用。
- **Sun control**：指示阳光控制子系统是否报告问题。此实体默认禁用。
- **Wi-Fi signal strength**：以 dBm 显示 Wi-Fi 信号强度。此实体默认禁用。

当 Duco 报告 `Error` 或 `Disable` 时，子系统问题实体会开启；当 Duco 报告 `OK` 时，这些实体会保持关闭。

## 使用场景

- 烹饪或淋浴时自动切换到高风量通风。
- 使用基于存在状态的自动化，在所有人离家时返回自动模式。
- 从自动化或脚本中选择特定的 Duco 通风状态。
- 通过日志簿监控一段时间内的通风活动。
- 根据连接的 Duco 模块报告的 CO₂ 水平或湿度触发自动化。

## 示例

以下示例实体 ID 使用 Home Assistant 在全新安装时分配的默认命名。请将它们替换为您自己系统中的实体 ID。

### 烹饪时激活高风量通风

此自动化在抽油烟机开启时将通风切换到高速，并在抽油烟机关闭五分钟后将其恢复为自动模式。

```yaml
- alias: "High ventilation while cooking"
  triggers:
    - trigger: state
      entity_id: switch.kitchen_hood
      to: "on"
  actions:
    - action: fan.set_percentage
      target:
        entity_id: fan.node_1
      data:
        percentage: 100

- alias: "Return to auto after cooking"
  triggers:
    - trigger: state
      entity_id: switch.kitchen_hood
      to: "off"
      for: "00:05:00"
  actions:
    - action: fan.set_percentage
      target:
        entity_id: fan.node_1
      data:
        percentage: 0
```

### 无人在家时减少通风

当最后一个人离家时，通风将控制权交还给 Duco（自动模式）。当有人返回时，切换到中速。

```yaml
- alias: "Ventilation auto mode on leave"
  triggers:
    - trigger: numeric_state
      entity_id: zone.home
      below: 1
  actions:
    - action: fan.set_percentage
      target:
        entity_id: fan.node_1
      data:
        percentage: 0

- alias: "Ventilation medium speed on arrive"
  triggers:
    - trigger: numeric_state
      entity_id: zone.home
      above: 0
  actions:
    - action: fan.set_percentage
      target:
        entity_id: fan.node_1
      data:
        percentage: 66
```

### 基于 CO₂ 增强通风

当 CO₂ 升至选定阈值以上时增强 Duco 风扇，并在 CO₂ 降至较低阈值以下时将其恢复为自动模式。

{% blueprint_example blueprint="duco/co2_ventilation.yaml" %}

### 基于湿度增强通风

当湿度升至选定阈值以上时增强 Duco 风扇，并在湿度降至较低阈值以下时将其恢复为自动模式。

{% blueprint_example blueprint="duco/humidity_ventilation.yaml" %}

## 数据更新

此集成每 10 秒 {% term polling polls %} Duco 箱一次。如果您在集成已设置完成后向 Duco 系统添加新的传感器模块（例如 CO₂ 或湿度传感器），它将在集成下次轮询数据时自动出现在 Home Assistant 中。无需重启或重新配置。

## 已知限制

- 新设置需要提供公共 API 2.1 或更高版本的 DUCO Connectivity Board。使用 Communication Board V1 的旧版系统不受支持。此集成已在 DucoBox Silent、DucoBox Focus 和 DucoBox Energy 上验证。具有相同 API 接口的其他系统仍可设置，但在经过验证和实现之前，某些特定于型号的功能可能仍然受限。
- Duco 箱强制执行每天 200 次写入请求的速率限制。达到限制时，集成会显示通知并停止发送写入请求，直到配额在午夜前后自动重置。
- 由连接的壁挂单元（例如 UCCO2）设置的定时速度覆盖无法从 Home Assistant 触发。它们是只读的：当前通风水平显示为百分比，但从 Home Assistant 设置速度始终使用永久手动模式（无时间限制的持续覆盖）。
- 某些特定于型号的传感器尚未在 Home Assistant 中提供。目前这会影响 DucoBox Energy 的部分传感器功能，并且支持 VOC 的节点系列目前仅提供通风相关实体。
- 当您通过 Duco 应用或固件注销传感器模块时，该节点会从 Duco API 中消失，Home Assistant 会在下次数据更新时自动移除它。但是，物理上从箱电路板断开（而非通过软件注销）的 BSRH 湿度传感器不会被固件视为已注销。其节点会无限期保留在 API 中，因此其实体会一直留在 Home Assistant 中，直到您通过 Duco 应用注销它。

## 故障排除

### 设备未被自动发现

如果您的 Duco 通风箱未被自动发现：

- 确保设备已通电并连接到与 Home Assistant 相同的网络。
- 检查 mDNS/Bonjour 流量是否被您的路由器或防火墙阻止。如果被阻止，集成仍可在设备下次续订 IP 地址租约时通过 DHCP 自动发现设备。
- 验证设备名称在路由器的设备列表或网络扫描器中显示为 "DUCO [MAC 地址]"。
- 如果发现持续失败，请使用设备的 IP 地址手动添加集成。

### 无法连接到 Duco 箱

#### 症状

集成设置失败并出现 "Cannot connect" 错误，或者在集成之前正常工作后所有实体都显示为不可用。

#### 描述

Home Assistant 无法在配置的地址访问 Duco 箱。这可能发生在初始设置期间，或在稍后运行期间，如果箱被重启、断电或其 IP 地址发生变化。

#### 解决方法

1. 检查 Duco 箱已通电并连接到您的本地网络。
2. 通过在本地网络的浏览器中打开 `http://<host>`，确认 IP 地址或主机名正确。
3. 如果箱可访问但实体仍不可用，请通过 {% my integrations title="**Settings** > **Devices & services**" %} > **Duco** > **Reload** 重新加载集成。
4. 如果 Duco 箱从路由器获得了新的 IP 地址，Home Assistant 会在下次通过 mDNS/Bonjour（zeroconf）发现该箱时自动更新地址。如果未发生这种情况，请参阅[重新配置集成](#reconfiguring-the-integration)。

### 设置提示此 Duco 系统不受支持

#### 症状

手动设置停止并显示以下消息：

> This Duco system is not supported by this integration. The integration requires a Duco Connectivity Board running public API 2.1 or newer.

#### 描述

Home Assistant 可以访问 Duco 设备，但检测到的系统未提供设置所需的 API 接口。此集成需要公共 API 版本 2.1 或更高版本的 DUCO Connectivity Board。

当您的系统使用较旧的 Communication Board V1，或电路板固件未提供公共 API 2.1 或更高版本时，可能会发生这种情况。

#### 解决方法

1. 确认您的系统使用 DUCO Connectivity Board。
2. 检查电路板固件是否提供公共 API 2.1 或更高版本。
3. 如果您的系统使用较旧的 Communication Board V1，Home Assistant 无法为该系统设置此集成。
4. 如果您的系统不满足这些要求，Home Assistant 无法为该系统设置新集成。
5. 如果您的系统应受支持，请收集诊断信息，并在 Home Assistant Core 中提交 issue，附上您的 Duco 型号、电路板详细信息和固件信息。

### 控制 Duco 设备失败（速率限制）

#### 症状

更改 Duco 控制项（例如风扇速度或 **Identify** 开关）失败，并在 Home Assistant 界面中显示通知：

> The Duco device has reached its daily write limit. Try again tomorrow.

#### 描述

Duco 箱强制执行每天 200 次写入请求的 API 写入限制。达到限制时，箱会拒绝进一步的写入请求，直到配额在午夜后不久重置。

#### 解决方法

1. 检查是否已达到每日写入限制。
   - 在 **Settings** > **System** > **Repairs** 下，打开右上角的 {% icon "mdi:dots-vertical" %} 菜单。
   - 选择 **System information**。
   - 在 Duco 部分中，您应能看到是否已达到每日写入限制。
2. 如果已达到限制，请等到午夜后不久配额重置。
3. 为避免再次触达限制，请降低向 Duco 系统发送命令的自动化频率。

## 重新配置集成

如果您的 Duco 通风箱获得新的 IP 地址，您可以在不移除并重新添加集成的情况下更新它。

当 zeroconf 发现可用时，Home Assistant 会自动更新地址。如果未发生这种情况，您可以手动更新：

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %}。
2. 找到 **Duco** 集成并选择它。
3. 选择集成旁边的三点菜单 {% icon "mdi:dots-vertical" %}，然后选择 **Reconfigure**。
4. 输入新的 IP 地址或主机名，然后选择 **Submit**。

Home Assistant 会验证新地址属于同一个 Duco 箱。如果您输入其他设备的地址，重新配置将被中止。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
