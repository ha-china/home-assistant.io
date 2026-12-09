---
description: 如何在 Home Assistant 中集成 Tessie 的说明。
ha_release: 2024.1
ha_domain: tessie
---

**Tessie** {% term integration %} 会公开连接到您 [Tessie](https://tessie.com/) 订阅的 Tesla 车辆和能源产品的各种命令和传感器。

## 如何使用此集成

此集成通过 Home Assistant 为您的 Tesla 车辆和能源产品提供全面的控制和监控：

### 车辆控制

- 监控电池电量、续航里程、充电状态和位置
- 控制空调（制热、制冷、座椅加热、方向盘加热）
- 锁定/解锁车门，控制车窗、后备箱、前备箱和充电口
- 开始/停止充电并设置充电限制
- 启用哨兵模式、代客模式和除霜模式
- 为 USB 端口和 12V 电源插座保持附件电源开启
- 闪烁车灯、鸣笛以及触发 HomeLink
- 跟踪车辆位置和导航目的地
- 向车辆发送导航目的地
- 安装软件更新

### 能源产品监控与控制

- 监控电池功率、电网功率、太阳能功率和负载消耗
- 查看能源储备和荷电状态
- 控制备用储备和运行模式
- 管理从电网充电和风暴观察设置
- 监控电网服务和虚拟电厂（VPP）参与情况

## 支持的设备

此集成支持所有 Tesla 车型和能源产品：

### 车辆

- Model 3
- Model Y
- Model S
- Model X
- Cybertruck

### 能源产品

- Powerwall 2/3
- Powerwall+
- 太阳能逆变器

## 前提条件

您必须拥有有效的 [Tessie](https://my.tessie.com/) 订阅，生成一个 [Tessie Access Token](https://my.tessie.com/settings/api)，并通过生成 [Tesla Virtual Key](https://www.tesla.com/_ak/tessie.com) 授予 Tessie 访问您 Tesla 车辆的权限。

{% include integrations/config_flow.md %}

## 数据更新

{% term integration %} 使用 Tessie 的缓存响应每 10 秒{% term polling "polling 轮询" %}一次车辆数据。

对于能源站点，实时和站点信息每 30 秒刷新一次，能源历史记录每 60 秒刷新一次。

## 故障排除

集成设置完成后，所有已连接的 Tesla 车辆和能源产品将自动添加到 Home Assistant。请注意，目前不支持通过 UI 进行重新配置。如果您需要更改 API 令牌或重新连接账户，则需要移除并重新添加该集成。

## 车辆实体

### 二进制传感器

该集成将为与您的车辆相关的各种指标创建二进制传感器实体：

#### 充电状态

- 电池充电中
- 电池加热器
- 已启用预热
- 已启用预约充电
- 已启用行程充电

#### 空调状态

- 左侧座椅自动空调
- 右侧座椅自动空调
- 方向盘自动空调
- 已启用过热保护
- 过热保护运行中

#### 车辆状态

- 行车记录仪录制中
- 前排驾驶员车窗
- 前排乘客车门
- 前排乘客车窗
- 后排驾驶员车门
- 后排驾驶员车窗
- 后排乘客车门
- 后排乘客车窗
- 左前胎压警告
- 右前胎压警告
- 左后胎压警告
- 右后胎压警告
- 用户在车内

### 按钮

该集成将创建按钮实体来控制车辆的各个方面：

- 禁用保持附件电源模式
- 启用保持附件电源模式
- 闪烁车灯
- HomeLink
- 鸣笛
- 无钥匙驾驶
- 播放放屁声
- 唤醒

保持附件电源模式会在车辆停放且车内无人时继续为 USB 端口和 12V 电源插座供电。它需要车辆固件 2025.38 或更高版本，并且即使没有插入任何设备也会增加能耗。

### 空调

该集成将创建一个空调实体来控制车辆的空调系统。此实体可以：

- 更改驾驶员设定温度
- 切换到三种保持模式之一：Keep、Pet 和 Camp
- 开启和关闭

乘客设定温度以传感器形式显示，但无法通过 Tessie 更改。

### 遮罩（cover）

该集成将创建遮罩实体来控制车辆的各个方面：

- 打开/关闭后备箱
- 打开/关闭充电口
- 打开前备箱
- 通风/关闭车窗
- 通风/关闭天窗

### 设备跟踪器

该集成将为车辆的当前位置和导航目的地创建设备跟踪器实体。

### 锁

该集成将创建锁实体来锁定和解锁车辆，并控制：

- 充电线缆
- 速度限制

### 媒体播放器

该集成将创建媒体播放器实体来显示每辆车当前正在播放的内容。

### 数字（number）

该集成将创建数字实体来控制：

- 充电电流
- 充电限制
- 速度限制

### 选择（select）

该集成将创建一个选择实体来控制每个座椅加热器。它允许您将每个座椅加热器设置为关闭、低、中或高。

对于配备通风座椅的车辆，还将添加一个选择实体来控制每个通风座椅。

加热座椅：

- 前排左侧
- 前排右侧
- 后排中央（如已安装）
- 后排左侧（如已安装）
- 后排右侧（如已安装）
- 第三排左侧（如已安装）
- 第三排右侧（如已安装）

通风座椅：

- 前排左侧
- 前排右侧

### 传感器

该集成将为与您的车辆相关的各种指标创建传感器实体：

#### 电池健康状态

- 电池模块最高温度
- 电池模块最低温度
- 电池组电流
- 电池组电压
- 累计使用能量
- 隐性损耗

#### 充电状态

- 电池充电中
- 电池电量
- 电池续航里程
- 电池续航里程估算（已禁用）
- 电池理想续航里程（已禁用）
- 充电线缆（已禁用）
- 已添加充电能量
- 充电口锁扣（已禁用）
- 充电速率
- 充电器电流
- 充电器功率
- 充电器电压
- 剩余能量

#### 空调状态

- 驾驶员温度设置
- 车内温度
- 车外温度
- 乘客温度设置

#### 行驶状态

- 目的地
- 距到达距离
- 功率
- 挡位状态
- 速度
- 到达时荷电状态
- 到达时间
- 交通延误

#### 车辆状态

- 里程表
- 在线
- 左前胎压
- 右前胎压
- 左后胎压
- 右后胎压

### 开关

该集成将创建开关实体来控制车辆的各个方面：

- 充电
- 除霜模式
- 哨兵模式
- 方向盘加热
- 代客模式

### 文本（text）

该集成将创建一个文本实体来向车辆发送导航目的地：

- 导航目的地

### 更新

该集成将显示车辆软件更新及其安装进度。只有在下载完成后，才能从 Home Assistant 安装更新。

## 能源实体

### 二进制传感器

- 具备备用能力
- 已启用电网服务
- 电网服务激活中
- 电网状态
- 风暴观察激活中

### 数字（number）

- 备用储备
- 离网储备

### 选择（select）

- 允许输出
- 运行模式

### 传感器

- 电池功率
- 剩余能量
- 发电机功率
- 电网功率
- 电网服务功率
- 孤岛状态
- 负载功率
- 充电百分比
- 太阳能功率
- 电池组总能量
- 版本
- 车辆
- <abbr title="Virtual power plant">VPP</abbr> 备用储备
- 故障状态代码
- 功率
- 状态代码

#### 能源历史

- 发电机为电池充电（已禁用）
- 电网为电池充电（已禁用）
- 太阳能为电池充电（已禁用）
- 电池放电（已禁用）
- 电池消耗能量（已禁用）
- 发电机消耗能量（已禁用）
- 电网消耗能量（已禁用）
- 太阳能消耗能量（已禁用）
- 发电机输出（已禁用）
- 电池向电网输出（已禁用）
- 发电机向电网输出（已禁用）
- 太阳能向电网输出（已禁用）
- 电网输入
- 电网服务输出（已禁用）
- 电网服务输入（已禁用）
- 太阳能输出（已禁用）
- 电池总充电量
- 电池总放电量
- 电网总输出量
- 家庭总用电量
- 太阳能总发电量

### 开关

- 允许从电网充电
- 风暴观察

## 能源仪表盘

能源历史传感器提供可直接在[能源仪表盘](/home-assistant/docs/energy/)上使用的累计能量值（kWh）。

或者，可以使用[模板传感器（Template Sensor）](/home-assistant/integrations/template/)从 `Battery power` 和 `Grid power` 传感器计算能量流，将正值和负值分离为正向输入和输出值。
然后，`Load power`、`Solar power` 和模板传感器可以使用 [Riemann Sum](/home-assistant/integrations/integration/) 将其瞬时功率（kW）值转换为累计能量值（kWh），
随后即可在能源仪表盘中使用。

## 示例

以下是一些使用 Tessie 集成的常见自动化示例：

### 出发前预热车辆

此自动化会在计划出发时间前 15 分钟预热您的 Tesla：

```yaml
automation:
  - alias: "Precondition Tesla before work"
    triggers:
      - trigger: time
        at: "07:45:00"
    conditions:
      - condition: time
        weekday:
          - mon
          - tue
          - wed
          - thu
          - fri
    actions:
      - action: climate.turn_on
        target:
          entity_id: climate.my_tesla
        data:
          temperature: 21
```

### 在非高峰时段开始充电

此自动化会在电价最低时开始充电：

```yaml
automation:
  - alias: "Charge Tesla during off-peak hours"
    triggers:
      - trigger: time
        at: "23:00:00"
    conditions:
      - condition: numeric_state
        entity_id: sensor.my_tesla_battery_level
        below: 80
      - condition: state
        entity_id: binary_sensor.my_tesla_battery_charging
        state: "off"
    actions:
      - action: switch.turn_on
        target:
          entity_id: switch.my_tesla_charge
```

### 自动化：电池达到目标时停止充电

此自动化会在达到所需充电电量时停止充电：

```yaml
automation:
  - alias: "Stop Tesla charging at 80%"
    triggers:
      - trigger: numeric_state
        entity_id: sensor.my_tesla_battery_level
        above: 79
    conditions:
      - condition: state
        entity_id: binary_sensor.my_tesla_battery_charging
        state: "on"
    actions:
      - action: switch.turn_off
        target:
          entity_id: switch.my_tesla_charge
```

### 到家时打开车库门

此自动化会在您的 Tesla 到家时打开车库门：

```yaml
automation:
  - alias: "Open garage when Tesla arrives"
    triggers:
      - trigger: zone.entered
        target:
          entity_id: device_tracker.my_tesla_location
        options:
          zone: zone.home
    actions:
      - action: cover.open_cover
        target:
          entity_id: cover.garage_door
```

### 自动化：充电完成时通知

此示例在车辆充电至至少 80% 荷电状态后停止充电时发送通知。

```yaml
alias: "Notify when Tessie charging is complete"
triggers:
  - trigger: state
    entity_id: binary_sensor.my_tesla_battery_charging
    from: "on"
    to: "off"
conditions:
  - condition: numeric_state
    entity_id: sensor.my_tesla_battery_level
    above: 79
actions:
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      message: "Tesla charging is complete at {{ states('sensor.my_tesla_battery_level') }}%."
```

## 故障排除

### 操作返回错误

如果车辆操作在 Home Assistant 中返回错误，您应首先尝试在 Tessie 应用中执行相同的操作。该应用将引导您完成修复常见问题（如命令签名或权限范围）的步骤。

### 命令签名

2021 年及以后制造的大多数 Tesla 车辆出于安全考虑需要命令签名。命令签名确保发送到您车辆的命令经过加密签名和验证。

要启用命令签名：

1. 在您的移动设备上打开 Tessie 应用。
2. 导航到您的车辆设置。
3. 按照提示设置 [Tesla Virtual Key](https://www.tesla.com/_ak/tessie.com)。
    - 这会在您的车辆上安装 Tessie 的唯一加密指纹。

配置完成后，来自 Tessie 的所有命令（包括通过 Home Assistant 发送的命令）都将使用 Tessie 的私钥进行签名。车辆在执行前会验证每个命令，即使您的 API 令牌泄露也能防止未经授权的访问。

命令签名兼容：

- Model 3 和 Model Y（所有年份）
- Model S 和 Model X（2021 年或更新）

### 缺少权限范围或权限

Tessie 需要特定的 Tesla 账户权限才能正常运行。如果某些功能无法使用，您可能需要验证您的账户是否已授予必要的权限范围：

- **车辆信息（Vehicle Information）** - 获取车辆数据（如电池电量或空调状态）所需
- **车辆位置（Vehicle Location）** - 跟踪车辆位置所需
- **车辆命令（Vehicle Commands）** - 控制车辆（如锁定/解锁或空调）所需
- **车辆充电管理（Vehicle Charging Management）** - 控制充电所需
- **能源产品信息（Energy Product Information）** - 获取能源产品数据所需
- **能源产品命令（Energy Product Commands）** - 控制能源产品（Powerwall、太阳能）所需

要验证或更新权限：

1. 登录您的 [Tessie 账户](https://my.tessie.com/)
2. 检查您的 Tesla 账户连接设置
3. 如有必要，重新进行身份验证以授予缺失的权限

如果您仍然遇到问题，请尝试在 Home Assistant 中移除并重新添加该集成。

### 数据未更新

如果车辆数据未按预期更新，这可能与您的 Tessie 字段配置有关。根据您的订阅级别和字段设置，某些车辆字段可能不会频繁更新。您可以在 [Tessie 账户设置](https://my.tessie.com/settings)中调整这些设置。

能源产品数据应定期更新，不受限制。

## 已知限制

- **乘客温度控制**：乘客设定温度以传感器形式显示，但无法通过 Tessie 或 Home Assistant 更改。只能控制驾驶员温度。
- **字段更新频率**：根据您的 Tessie 订阅级别和字段配置设置，某些车辆数据字段可能不会频繁更新。
- **无法重新配置**：该集成无法通过 UI 重新配置。要更改您的 API 令牌或设置，您必须移除并重新添加该集成。
- **软件更新**：只有在车辆下载完成后，才能从 Home Assistant 安装车辆软件更新。
- **保持附件电源状态**：Tessie 不会报告保持附件电源模式当前是否处于活动状态，因此它以单独的启用和禁用按钮而非开关的形式呈现。自动化可以开启或关闭它，但无法检查其当前状态。

## 诊断

Tessie 集成支持[诊断数据收集](/home-assistant/docs/configuration/troubleshooting/#download-diagnostics)以帮助排除问题。如果您在使用该集成时遇到问题，可以下载诊断信息以便在报告问题时附上。

诊断数据包含从 Tessie 接收到的所有设备 API 数据的完整副本。这些信息有助于开发人员调查问题。

## 移除集成

{% include integrations/remove_device_service.md %}
