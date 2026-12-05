---
description: 将您的 SEKO PoolDose 水处理系统连接到 Home Assistant。
ha_release: '2025.9'
ha_domain: pooldose
---

**SEKO PoolDose** {% term integration %} 将 [SEKO](https://www.seko.com/) 水处理系统连接到 Home Assistant。SEKO 是一家为泳池和水疗设备制造各种监测与控制装置的厂商。

此集成使用未公开的本地 HTTP API。它提供泳池传感器的实时读数，例如温度、pH、ORP/Redox、报警状态、继电器状态以及配置参数。

## 前提条件

1. 按照用户手册安装并设置 PoolDose 设备。
   1. 特别是，将设备连接到您的 Wi-Fi 网络。
   2. 确定设备的 IP 地址或主机名。
2. 浏览到该 IP 地址或主机名。使用 HTTP 和端口 80。
   1. 登录到 Web 界面。
   2. 验证传感器数据是否显示，例如以仪表形式显示的水温或 pH 值。
   3. 停用设备密码，即将其设置为 0000。
3. 可选：阻止设备的互联网访问，以保证完全本地运行，并防止可能造成破坏的固件更新。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: 您设备的 IP 地址或主机名。可在设备或路由器的 Web 界面中找到。
{% endconfiguration_basic %}

## 移除集成

此集成遵循标准的集成移除流程。无需额外步骤。

{% include integrations/remove_device_service.md %}

## 数据更新

此集成默认每 10 分钟（600 秒）从设备{% term polling polls %}一次数据。此轮询间隔经过配置，以在数据新鲜度与设备稳定性之间取得平衡：

- 设备不支持频繁请求，较短的间隔可能导致其变得不稳定
- 物理水处理数值通常变化缓慢，不需要频繁监测
- 此间隔可为泳池水管理提供足够的监测，同时保持设备可靠性

### 更新与写入行为

避免对只读值进行并行读取，写入操作会串行执行（一次一个值）。这减少了设备有限硬件的负载，并防止竞态条件。

## 支持的设备

已知此集成支持以下设备：

- SEKO PoolDose Double
- SEKO PoolDose Double Spa
- SEKO PoolDose pH+ORP CF Group Wi-Fi
- SEKO PoolDose pH
- BWT MEDO CONNECT Wi-Fi
- BWT Manager Connect Duo
- VÁGNER POOL VA DOS BASIC
- VÁGNER POOL VA DOS EXACT
- KEMI DOSE AQUAVIVA pH-ORP
- KEMI DOSE AQUAVIVA pH-ORP-CL

## 支持的功能

此集成提供以下实体。

### 二元传感器

- **循环泵报警**：循环泵问题。
- **pH 罐液位报警**：pH 投加液液位过低。
- **ORP 罐液位报警**：ORP 投加液液位过低。
- **氯罐液位报警**：氯投加液液位过低。
- **流量报警**：水流问题。
- **pH 过量投加报警**：检测到 pH 投加过量。
- **pH 过量投加报警替代**：替代的 pH 过量投加报警。
- **pH 过低**：pH 水平过低。
- **pH 过高**：pH 水平过高。
- **ORP 过量投加报警**：检测到 ORP 投加过量。
- **ORP 过量投加报警替代**：替代的 ORP 过量投加报警。
- **氯过量投加报警**：检测到氯投加过量。
- **氯过量投加报警替代**：替代的氯过量投加报警。
- **氯过低（ORP）**：基于 ORP 读数的氯浓度过低。
- **氯过高（ORP）**：基于 ORP 读数的氯浓度过高。
- **氯过高**：氯浓度过高。
- **报警继电器**：主报警继电器状态。
- **辅助继电器 1**：辅助继电器 1 输出状态。
- **辅助继电器 2**：辅助继电器 2 输出状态。
- **辅助继电器 3**：辅助继电器 3 输出状态。
- **水温过低**：水温过低。
- **水温过高**：水温过高。
- **系统待机**：系统处于待机模式。
- **循环泵监测**：控制器在投加时是否监测泳池循环泵。
- **通电延迟**：是否在设备通电后、启用泵和投加控制前应用安全延迟。
- **流量延迟**：是否在检测到水流后、开始投加前应用延迟，以便循环稳定。

### 传感器

- **温度**：水温。
  - **单位**：°C、°F
- **pH**：pH 值。
- **ORP**：当前 ORP（Redox）值。
  - **单位**：mV
- **氯**：氯浓度。
  - **单位**：ppm
- **流量**：水流量。
  - **单位**：L/s、m³/h
- **pH 投加类型**：所使用的 pH 投加类型。
  - **值**：pH+、pH-
- **蠕动 pH 投加**：pH 蠕动投加模式。
  - **值**：关闭、比例、开/关、定时
- **pH 过量投加报警时间**：pH 过量投加报警的时间阈值。
  - **单位**：min
- **ORP 投加类型**：所使用的 ORP 投加类型。
  - **值**：低、高
- **蠕动 ORP 投加**：ORP 蠕动投加模式。
  - **值**：关闭、比例、开/关、定时
- **氯投加类型**：所使用的氯投加类型。
  - **值**：低、高
- **蠕动氯投加**：氯蠕动投加模式。
  - **值**：关闭、比例、开/关、定时、循环
- **ORP 过量投加报警时间**：ORP 过量投加报警的时间阈值。
  - **单位**：min
- **pH 校准类型**：所使用的 pH 校准类型。
  - **值**：关闭、参考、1 点、2 点
- **pH 校准偏移**：pH 校准偏移值。
  - **单位**：mV
- **pH 校准斜率**：pH 校准斜率值。
  - **单位**：mV
- **ORP 校准类型**：所使用的 ORP 校准类型。
  - **值**：关闭、参考、1 点
- **ORP 校准偏移**：ORP 校准偏移值。
  - **单位**：mV
- **ORP 校准斜率**：ORP 校准斜率值。
  - **单位**：mV
- **总量计**：累计的总水量。
  - **单位**：L、m³
- **设备配置**：整体水处理配置，定义哪些测量和投加通道处于活动状态。
  - **值**：pH+ORP（仅控制 pH 和 ORP）、pH+ORP+氯（控制 pH、ORP 以及一个额外的氯投加通道）
- **温度单位**：温度测量单位。
  - **值**：摄氏度、华氏度

### 数字

- **pH 目标**：用于自动投加控制的目标 pH 值。
- **ORP 目标**：用于自动投加控制的目标 ORP（Redox）值。
  - **单位**：mV
- **氯目标**：用于自动投加控制的目标氯浓度。
  - **单位**：ppm
- **pH 过量投加报警下限**：pH 过量投加检测的下限阈值。
- **pH 过量投加报警上限**：pH 过量投加检测的上限阈值。
- **ORP 过量投加报警下限**：ORP 过量投加检测的下限阈值。
  - **单位**：mV
- **ORP 过量投加报警上限**：ORP 过量投加检测的上限阈值。
  - **单位**：mV
- **氯过量投加报警下限**：氯过量投加检测的下限阈值。
  - **单位**：ppm
- **氯过量投加报警上限**：氯过量投加检测的上限阈值。
  - **单位**：ppm
- **pH 投加间隔时间**：pH 投加周期之间的暂停时长。
  - **单位**：s
- **ORP 投加间隔时间**：ORP 投加周期之间的暂停时长。
  - **单位**：s
- **氯投加间隔时间**：氯投加周期之间的暂停时长。
  - **单位**：s
- **通电延迟计时器**：通电后开始投加前的延迟。
  - **单位**：s
- **流量延迟计时器**：检测到水流后开始投加前的延迟。
  - **单位**：s

### 开关

- **暂停投加**：暂停或恢复投加过程。
- **泵监测**：启用或禁用泵监测。
- **频率输入**：启用或禁用流量计的频率输入。

### 选择

- **水表单位**：水表测量单位。
  - **选项**：升、立方米
- **流量单位**：流量测量单位。
  - **选项**：立方米每小时、升每秒
- **pH 投加类型**：pH 投加类型。
  - **选项**：pH+ / 碱性、pH- / 酸性
- **pH 投加方式**：pH 投加控制方式。
  - **选项**：禁用、比例控制、开/关控制、定时投加
- **ORP 投加类型**：ORP/Redox 投加类型。
  - **选项**：低强度、高强度
- **ORP 投加方式**：ORP/Redox 投加控制方式。
  - **选项**：禁用、比例控制、开/关控制、定时投加
- **氯投加类型**：氯投加类型。
  - **选项**：低强度、高强度
- **氯投加方式**：氯投加控制方式。
  - **选项**：禁用、比例控制、开/关控制、定时投加

## 示例

### 监测 ORP 水平并发送警报

此自动化监测泳池的 ORP 水平，并在其超出推荐范围时发送通知。

```yaml
automation:
  - alias: "Pool ORP out of range"
    triggers:
      - trigger: numeric_state
        entity_id: sensor.pool_device_orp
        below: 650
        id: "low"
      - trigger: numeric_state
        entity_id: sensor.pool_device_orp
        above: 750
        id: "high"
    actions:
      - action: notify.notify
        data:
          title: "Pool ORP alert"
          message: "ORP level is {{ trigger.id }}: {{ states('sensor.pool_device_orp') }} mV"
```

### 监测 pH 水平并发送警报

此自动化监测泳池的 pH 水平，并在其超出推荐范围时发送通知。

```yaml
automation:
  - alias: "Pool pH out of range"
    triggers:
      - trigger: numeric_state
        entity_id: sensor.pool_device_ph
        below: 6.8
        id: "low"
      - trigger: numeric_state
        entity_id: sensor.pool_device_ph
        above: 7.6
        id: "high"
    actions:
      - action: notify.notify
        data:
          title: "Pool pH alert"
          message: "pH level is {{ trigger.id }}: {{ states('sensor.pool_device_ph') }}"
```

### 在 pH 极端时暂停投加

此自动化在 pH 水平达到危险的高值或低值时暂停投加系统，防止过量投加化学品。

```yaml
automation:
  - alias: "Pause dosing on extreme pH"
    triggers:
      - trigger: numeric_state
        entity_id: sensor.pool_device_ph
        below: 6.5
        id: "too_low"
      - trigger: numeric_state
        entity_id: sensor.pool_device_ph
        above: 8.0
        id: "too_high"
    actions:
      - action: switch.turn_on
        target:
          entity_id: switch.pool_device_pause_dosing
      - action: notify.notify
        data:
          title: "Pool dosing paused"
          message: "Dosing paused - pH is {{ trigger.id }}: {{ states('sensor.pool_device_ph') }}"
```

### 泳池监测仪表盘

此示例组合多种卡片类型，创建一个全面的泳池监测视图。

```yaml
type: vertical-stack
cards:
  - type: entities
    title: Pool status
    entities:
      - entity: sensor.pool_device_temperature
        name: Temperature
      - entity: sensor.pool_device_ph
        name: pH level
      - entity: sensor.pool_device_orp
        name: ORP level
      - entity: switch.pool_device_pause_dosing
        name: Dosing control
  - type: horizontal-stack
    cards:
      - type: gauge
        entity: sensor.pool_device_ph
        name: pH
        min: 6.5
        max: 8.0
        needle: true
        segments:
          - from: 6.5
            color: var(--error-color)
          - from: 6.8
            color: var(--warning-color)
          - from: 7.2
            color: var(--success-color)
          - from: 7.6
            color: var(--warning-color)
          - from: 7.8
            color: var(--error-color)
      - type: gauge
        entity: sensor.pool_device_orp
        name: ORP
        unit: mV
        min: 600
        max: 800
        needle: true
        segments:
          - from: 600
            color: var(--error-color)
          - from: 650
            color: var(--success-color)
          - from: 750
            color: var(--error-color)
  - type: history-graph
    title: 24 hour trends
    hours_to_show: 24
    entities:
      - entity: sensor.pool_device_ph
      - entity: sensor.pool_device_orp
      - entity: sensor.pool_device_temperature
  - type: entities
    title: Alarms
    state_color: true
    entities:
      - entity: binary_sensor.pool_device_ph_tank_level_alarm
        name: pH tank level
      - entity: binary_sensor.pool_device_orp_tank_level_alarm
        name: ORP tank level
      - entity: binary_sensor.pool_device_ph_overfeed_alarm
        name: pH overfeed
      - entity: binary_sensor.pool_device_orp_overfeed_alarm
        name: ORP overfeed
      - entity: binary_sensor.pool_device_flow_rate_alarm
        name: Flow rate
```

## 数据更新

此集成默认每 10 分钟（600 秒）从设备{% term polling polls %}一次数据。此轮询间隔经过配置，以在数据新鲜度与设备稳定性之间取得平衡：

- 设备不支持频繁请求，较短的间隔可能导致其变得不稳定。
- 物理水处理数值通常变化缓慢，不需要频繁监测。
- 此间隔可为泳池水管理提供足够的监测，同时保持设备可靠性。

### 更新与写入行为

避免对只读值进行并行读取，写入操作会串行执行（一次一个值）。这减少了设备有限硬件的负载，并防止竞态条件。

## 已知限制

### 硬件与连接问题

PoolDose 设备具有两个可能影响其网络连接的特性：

- **硬件限制**：这些设备使用小型控制器，Web 服务器和数据处理任务会使其负载较重。这可能偶尔导致短暂的连接中断，不过设备通常能快速恢复。

- **节能模式**：当设备设置中启用泵监测功能时，如果未检测到泵运行，设备通常会进入节能模式。在此期间，设备可能响应较慢或在网络上暂时不可用，例如在夜间。

### 缓存数据行为

这些限制是该设备的正常行为，而非集成本身的问题。为应对这些连接问题，当设备暂时无响应时，集成会缓存数值最多 300 秒（5 分钟）。此缓存期过后，实体将显示为“不可用”，直到设备再次提供新数据。

## 故障排除

### 找不到设备

#### 症状：“无法在网络上找到设备”

尝试设置集成时，您收到无法找到设备的错误。

##### 描述

设备可能未正确连接到您的网络，或者它可能使用了与预期不同的 IP 地址或主机名。

##### 解决方法

要解决此问题，请尝试以下步骤：

1. 检查您的设备是否已通电并连接到 Wi-Fi 网络。
2. 在路由器的设备列表或 DHCP 客户端表中查找名为“kommspot”的设备。
3. 在集成设置中使用“kommspot”显示的 IP 地址。
4. 确保设备与 Home Assistant 位于同一网段。

### 连接被拒绝

#### 症状：“连接被拒绝”或身份验证错误

即使设备在网络上被找到，集成也无法连接到设备。

##### 描述

这通常发生在设备的 Web 界面密码未设置为默认值（0000）或未正确停用时。

##### 解决方法

要解决此问题：

1. 使用 Web 浏览器浏览到设备的 IP 地址。
2. 登录到 Web 界面。
3. 将密码设置为默认值（0000）或停用密码保护。
4. 再次尝试设置集成。

### 连接不稳定

#### 症状：实体频繁变为不可用

传感器实体会间歇性显示为“不可用”，尤其是在一天中的某些时段。

##### 描述

这是 PoolDose 设备的正常行为。当循环泵未运行时，设备会进入一种睡眠模式，对网络请求的响应变慢。

##### 解决方法

此行为是预期内的，并不表示集成存在问题：

1. 当设备暂时无响应时，集成会使用缓存值。
2. 一旦设备再次响应，实体将恢复正常。
3. 在创建依赖这些传感器的自动化时，请考虑此行为。

### 缺少蠕动泵状态

#### 症状：没有可用的蠕动泵状态数据

蠕动泵状态传感器不显示任何数据或显示为不可用。

##### 描述

PoolDose 设备仅在设备设置中启用了这些泵的外部继电器时，才会传播蠕动投加泵的状态。

##### 解决方法

要获取蠕动泵状态数据：

1. 浏览到您的 PoolDose 设备设置。
2. 找到 pH 和 ORP 泵的外部继电器配置。
3. 为要监测的泵启用外部继电器。
4. 保存设置，如有需要则重启设备。

## 诊断

此集成提供诊断信息，以帮助调试和故障排除。诊断输出包括：

- 协调器报告的设备信息，敏感值已隐去。
- 协调器从设备获取的最新数据。

要收集诊断信息，请转到 **设置** > **设备与服务**，打开 PoolDose 集成，
点击集成条目上的三点菜单，选择 **下载诊断**。在报告问题时附上下载的文件，以帮助维护者进行调查。

## 移除集成

此集成遵循标准的集成移除流程。无需额外步骤。

{% include integrations/remove_device_service.md %}
