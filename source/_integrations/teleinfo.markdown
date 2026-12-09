---
description: 使用 Télé-Information Client (TIC) 协议读取法国 Linky 智能电表的用电数据。
ha_release: 2026.5
ha_domain: teleinfo
---

**Teleinfo** {% term integration %} 集成从法国称为 Télé-Information Client (TIC) 的电力计量系统读取数据。该协议被 Linky 智能电表以及由法国电网配电运营商 [Enedis](https://www.enedis.fr/) 部署的较旧电子电表所使用。

通过将 Teleinfo USB 适配器连接到电表的 TIC 输出端口，您可以直接在 Home Assistant 中监控实时用电数据。这包括每个电价时段的电能指数、视在功率、瞬时电流以及电价信息。所有数据均从串口本地读取，不依赖云端。

## 支持的设备

### 电表

- 启用了 TIC 输出并处于 historique 模式的 Linky 智能电表（由 Enedis 在法国部署）
- 带有 TIC 输出的较旧电子电表（Linky 之前），处于 historique 模式

### USB 适配器

该集成会自动发现以下 USB 适配器：

- **FTDI FT2232**（USB VID:PID `0403:6015`）：GCE Electronics Teleinfo USB、Cartelectronic
- **Silicon Labs CP2102**（USB VID:PID `10C4:EA60`）：各种 Teleinfo USB 适配器

您也可以手动配置连接到电表 TIC 输出端口的任何串口适配器。

## 前提条件

在设置此集成之前，请确保您具备以下条件：

1. 一台启用了 TIC 输出并设置为 historique 模式的 Linky 电表（或兼容的电子电表）。不支持较新的 standard 模式。如果您的电表处于 standard 模式，可以请求 Enedis 将其切换回 historique 模式。
2. 一个连接到电表 TIC 端子（I1 和 I2）的 Teleinfo USB 适配器。
3. USB 适配器已插入您的 Home Assistant 主机。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Serial port:
    description: "连接到 Teleinfo USB 适配器的串口路径（例如 `/dev/ttyUSB0` 或 `/dev/serial/by-id/` 路径）。"
{% endconfiguration_basic %}

## 支持的功能

**Teleinfo** 集成提供以下 {% term entities %} 实体。

### 传感器

创建的传感器取决于您的用电合同类型。该集成会自动检测您的合同，并仅创建相关的传感器。

#### 通用传感器（所有合同）

- **视在功率**（`PAPP`）
  - **描述**：瞬时视在功率（VA）。
  - **设备类别**：`apparent_power`

- **瞬时电流**（`IINST`）
  - **描述**：瞬时电流（A）。[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。
  - **设备类别**：`current`

- **当前电价时段**（`PTEC`）
  - **描述**：当前生效的电价时段代码。

#### Base 合同

- **Base 指数**（`BASE`）
  - **描述**：总电能指数（Wh）。总量递增计数器。
  - **设备类别**：`energy`

#### HC（Heures Creuses，低谷时段）合同

- **低谷时段指数**（`HCHC`）
  - **描述**：低谷时段的电能指数（Wh）。总量递增计数器。
  - **设备类别**：`energy`

- **高峰时段指数**（`HCHP`）
  - **描述**：高峰时段的电能指数（Wh）。总量递增计数器。
  - **设备类别**：`energy`

#### EJP 合同

- **正常时段指数**（`EJPHN`）
  - **描述**：正常时段的电能指数（Wh）。总量递增计数器。
  - **设备类别**：`energy`

- **高峰移动时段指数**（`EJPHPM`）
  - **描述**：高峰移动时段的电能指数（Wh）。总量递增计数器。
  - **设备类别**：`energy`

- **EJP 预警**（`PEJP`）
  - **描述**：距离下一个 EJP 高峰时段的分钟数。默认禁用。
  - **设备类别**：`duration`

#### Tempo (BBR) 合同

- **蓝色日低谷指数**（`BBRHCJB`）
  - **描述**：蓝色日低谷时段的电能指数（Wh）。总量递增计数器。
  - **设备类别**：`energy`

- **蓝色日高峰指数**（`BBRHPJB`）
  - **描述**：蓝色日高峰时段的电能指数（Wh）。总量递增计数器。
  - **设备类别**：`energy`

- **白色日低谷指数**（`BBRHCJW`）
  - **描述**：白色日低谷时段的电能指数（Wh）。总量递增计数器。
  - **设备类别**：`energy`

- **白色日高峰指数**（`BBRHPJW`）
  - **描述**：白色日高峰时段的电能指数（Wh）。总量递增计数器。
  - **设备类别**：`energy`

- **红色日低谷指数**（`BBRHCJR`）
  - **描述**：红色日低谷时段的电能指数（Wh）。总量递增计数器。
  - **设备类别**：`energy`

- **红色日高峰指数**（`BBRHPJR`）
  - **描述**：红色日高峰时段的电能指数（Wh）。总量递增计数器。
  - **设备类别**：`energy`

- **明日颜色**（`DEMAIN`）
  - **描述**：次日的 Tempo 颜色。默认禁用。

## 示例

### 能源仪表盘

您可以将电能指数传感器添加到能源仪表盘中，以跟踪您随时间变化的用电量：

1. 前往 {% my energy title="**设置** > **仪表盘** > **能源**" %}。
2. 在**电网** > **用电量**下，选择**添加用电量**。
3. 根据您的电价选择相应的指数传感器。对于 Tempo 电价，请添加全部六个指数传感器（蓝色、白色和红色日的高峰和低谷）。

### 自动化：高功率警报

```yaml
- alias: "High power consumption alert"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.teleinfo_XXXXXXXXXXXX_apparent_power
      above: 6000
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "High power usage"
        message: "Apparent power is above 6000 VA"
```

### 自动化：明日 Tempo 颜色

```yaml
- alias: "Notify tomorrow's Tempo color"
  triggers:
    - trigger: time
      at: "18:00:00"
  conditions:
    - condition: not
      conditions:
        - condition: state
          entity_id: sensor.teleinfo_XXXXXXXXXXXX_tomorrow_color
          state: "unknown"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Tempo color tomorrow"
        message: >-
          Tomorrow is a
          {{ states(
            'sensor.teleinfo_XXXXXXXXXXXX_tomorrow_color'
          ) }} day
```

## 数据更新

**Teleinfo** 集成每 10 秒从串口 {% term polling "polling 轮询" %} 一次数据。每次轮询会以 1200 波特率（historique 模式）打开串口，读取一个完整的 Teleinfo 帧，并使用 `pyteleinfo` 库解码标签-值对。

如果在 10 秒超时内未收到数据或帧不完整，实体将变为不可用状态，直到下一次成功读取。

## 已知限制

### 仅支持 historique 模式

仅支持旧版 1200 波特率的 historique TIC 模式。某些 Linky 电表上提供的较新 "standard" 模式（9600 波特率）尚未实现。

### 仅支持单相

该集成读取单相 Teleinfo 标签。不支持三相安装。

## 故障排除

### 找不到串口

- 确保 USB 适配器已插入。您可以通过检查 `/dev/ttyUSB*` 或 `/dev/serial/by-id/` 设备来验证。
- 如果您使用的是 Home Assistant OS，设备应会自动透传。对于容器安装，请确保已映射设备（例如 `--device=/dev/ttyUSB0`）。

### 串口权限被拒绝

- 运行 Home Assistant 的用户需要对串口设备的读取权限。
- 在 Linux 上，将该用户添加到 `dialout` 组：`sudo usermod -aG dialout homeassistant`。
- 更改组成员身份后重启 Home Assistant。

### 等待 Teleinfo 数据超时

- 确保电表的 TIC 输出已启用（如有需要请联系 Enedis）。
- 检查电表 I1/I2 端子与 USB 适配器之间的接线。
- 如果您的适配器有模式开关，请确认其设置为 historique 模式（1200 波特率）。

### “无法解码 Teleinfo 帧”错误

这通常表示串行线路上的数据已损坏。请检查是否存在电磁干扰或连接松动，并尝试使用电表与适配器之间更短的电缆。

### USB 设备未被自动检测

只有 FTDI FT2232（`0403:6015`）和 Silicon Labs CP2102（`10C4:EA60`）适配器会被自动发现。对于其他适配器，请使用手动配置流程并直接输入串口路径。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
