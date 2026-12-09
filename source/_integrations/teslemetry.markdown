---
description: 如何在 Home Assistant 中集成 Teslemetry 的说明。
ha_release: 2024.2
ha_domain: teslemetry
---

**Teslemetry** {% term integration %} 集成会公开连接到 [Teslemetry](https://teslemetry.com/) 订阅的 Tesla 车辆和能源站点（energy site）的各种命令和传感器。

## 前提条件

您必须拥有一个带有有效订阅的 [Teslemetry](https://teslemetry.com) 账户。

[虚拟密钥](https://teslemetry.com/docs/topics/virtualkey) 是 Teslemetry 的公钥，通过 Tesla 应用安装在您的车辆中。车队遥测（fleet telemetry，实时流式传输）和签名车辆命令都需要它。由于几乎所有车辆都同时支持这两者，几乎所有用户都需要它：如果您的车辆支持虚拟密钥，请将其作为标准设置步骤进行安装。在此类车辆上安装该密钥之前，Home Assistant 会显示修复问题，车辆数据不会更新，其命令也会失败。密钥安装完成后，流式传输会立即开始，无需重新加载集成。不支持虚拟密钥的车辆属于例外。它们仍可使用 Teslemetry，但功能受限——数据通过轮询而非流式传输获取，且在 Tesla 允许的情况下命令不进行签名。

{% include integrations/config_flow.md %}

## 蓝牙车辆控制

默认情况下，Teslemetry 通过云端发送所有车辆命令。如果 Home Assistant 可以访问[蓝牙适配器](/home-assistant/integrations/bluetooth/)，您可以通过蓝牙配对车辆，使其命令通过本地连接直接发送到汽车，并在本地连接不可用时自动回退到云端。

### 要求

- Home Assistant 可用的蓝牙适配器，例如内置适配器或[蓝牙代理](/home-assistant/connectivity/bluetooth/#remote-adapters-bluetooth-proxies)。
- 设置配对时，车辆必须在该适配器的蓝牙范围内。
- 车辆必须支持 Tesla 的车辆命令协议。不支持的车辆（例如某些 2021 年之前的 Model S 和 Model X 车辆）在添加本地车辆时不会显示在列表中。

### 设置蓝牙控制

蓝牙控制为可选功能，按车辆设置。您可以从 Teslemetry 集成中添加每辆想要本地控制的车辆。

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %} 并选择 **Teslemetry** 集成。
2. 选择 **添加本地车辆**。
3. 选择您想通过蓝牙控制的账户车辆，然后选择 **提交**。
4. Home Assistant 会通过蓝牙查找车辆。请确保车辆在范围内，且附近的车钥匙少于三把，然后继续。
5. 如果车辆的密钥列表中还没有 Home Assistant 的蓝牙密钥，Home Assistant 会要求您添加它。选择 **提交**，然后在约 30 秒内将您的钥匙卡轻触中控台读卡器。车辆触摸屏在等待卡片时会显示提示。如果未及时轻触卡片，请再次选择 **提交** 并更快地轻触。

每辆车只需执行一次此操作。如果 Home Assistant 的密钥之后从车辆的密钥列表中被移除，下次添加该车辆时，Home Assistant 会再次要求您轻触钥匙卡。

当车辆在蓝牙范围内时，其命令会优先使用本地连接，并在需要时自动回退到云端。这可以让锁定、解锁或闪烁灯光等命令明显更快。当车辆离开时，其命令使用云端，并在返回时自动切换回蓝牙。

### 蓝牙连接传感器

每辆为蓝牙控制配对的车辆都会获得两个诊断二进制传感器。没有蓝牙控制的车辆则没有。

- **蓝牙**：当 Home Assistant 蓝牙适配器当前能看到车辆时开启，表示汽车在范围内且可通过蓝牙访问。它并不表示 Home Assistant 已连接到车辆。它只监听车辆的蓝牙广播，因此绝不会连接或唤醒汽车。当车辆离开范围后，其广播可能需要长达约 195 秒才会被视为过期，再加上 Home Assistant 下次检查最多 300 秒，之后此传感器才会关闭。
- **蓝牙会话**：当 Home Assistant 与车辆之间存在打开的蓝牙连接时开启。连接仅在发送命令期间保持，因此此传感器大部分时间处于关闭状态。它默认被禁用。

### 移除蓝牙控制

移除 Teslemetry 集成或单辆车的配对，会使 Home Assistant 停止通过蓝牙路由该车辆的命令，并忘记存储的蓝牙地址。它不会从车辆本身撤销 Home Assistant 的虚拟密钥。该密钥在汽车上保持授权状态，直到您在车辆上将其移除。

要完全撤销 Home Assistant 的访问权限：

1. 坐进车内，在触摸屏上选择 **Controls** > **Locks**。
2. 在密钥列表中，找到您为 Home Assistant 设置蓝牙控制时添加的那一个，并选择其垃圾桶图标。
3. 出现提示时，通过将已认证的钥匙卡或钥匙扣轻触中控台读卡器来确认移除。

如果您使用的其他应用也通过虚拟密钥连接到车辆，它们会出现在同一列表中，因此请确保移除正确的那一个。

## 本地 Powerwall 控制

默认情况下，Teslemetry 通过云端发送能源站点命令。如果您的能源站点包含 Powerwall 2 或 Powerwall 3，您可以将 Home Assistant 与您的 Powerwall 配对，使其可以通过本地网络直接发送命令。本地命令更快。每当本地连接不可用时，Home Assistant 会自动回退到云端，因此您现有的基于云端的能源实体仍可正常工作。

### 要求

- 本地网络上可访问的 Powerwall 2 或 Powerwall 3。

### 设置本地控制

本地控制为可选功能，按能源站点添加。只有带有 Powerwall 的站点才能添加，因此仅有壁挂充电连接器或太阳能电池板的站点不会提供此选项。

要配对您的 Powerwall 或 Backup Gateway：

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %} 并选择 **Teslemetry** 集成。
2. 选择 **添加本地能源站点**。
3. 在 **能源站点** 下，选择您想通过本地网络控制其 Powerwall 的站点，然后继续。
4. 在 **批准本地访问密钥** 步骤，将主 Powerwall 上的开/关开关拨到关闭再拨回开启，以批准 Home Assistant 的访问，然后继续。此操作只需执行一次。
5. 在 **连接到您的 Powerwall 系统** 步骤，确认 Home Assistant 发现的本地网络地址（如有需要可编辑），并在 **密码** 字段中输入 Powerwall 的 Wi-Fi 密码。只需最后 5 个字符——可在 Powerwall 3 前盖后面的 QR 标签上找到，或在 Powerwall 2 的 Backup Gateway 门后找到。

配对完成后，Home Assistant 会存储您 Powerwall 的地址和密码，并直接向其发送能源命令，每当无法访问 Powerwall 时会自动回退到云端。

配对的能源站点还会获得仅在本地网络上从您的 Powerwall 获取的额外实体，例如 **电网正常** 和 **接触器已闭合**。它们在[能源站点实体表](#energy-sites)中标记为 **本地**。每个实体仅在您的 Powerwall 报告其值时才会创建，并且在无法访问 Powerwall 时变为不可用。如果 Home Assistant 启动时无法访问您的 Powerwall，这些实体仍会被创建并保持不可用状态，一旦 Powerwall 响应便会自行更新，无需重新加载。

[调度电池电力](/home-assistant/actions/teslemetry.dispatch_battery_power/) 动作（以设定功率在设定时间内为 Powerwall 充电或放电）和[恢复电池运行](/home-assistant/actions/teslemetry.resume_battery_operation/) 动作（使其提前恢复正常运行）适用于任何带有 Powerwall 的能源站点。在配对的能源站点上，它们会首先直接发送到您的 Powerwall，当无法访问 Powerwall 时则通过 Teslemetry 发送。

配对的能源站点还会获得连接到主 Powerwall 3 的每路太阳能组串的电压和电流，例如 **PV 组串 A 电压** 和 **PV 组串 A 电流**。与其他 **本地** 实体一样，每个实体仅在您的 Powerwall 报告其值时才会创建。

{% note %}
移除 Teslemetry 集成不会从您的 Powerwall 系统中撤销访问密钥，因此使用相同密钥的其他应用或集成仍可正常工作。
{% endnote %}

## 实体

这些是 Teslemetry 集成中可用的实体。并非所有实体默认启用，也并非所有值始终可用。
设备追踪器平台中的实体特别需要 `Vehicle location` 权限范围，否则将显示为不可用。
**太阳能充电** 开关和 **太阳能充电下限** 数字实体属于 Labs 预览功能的一部分，只有在启用后才会出现，如下文[太阳能充电](#charge-on-solar)所述。
**启用保持附件电源** 和 **禁用保持附件电源** 按钮仅为固件 2025.38 或更新版本的车辆创建。

### 车辆

**蓝牙** 列标记了在车辆已配对且在 Home Assistant 蓝牙适配器范围内时，其命令可通过蓝牙控制车辆的实体。设置和要求请参见[蓝牙车辆控制](#bluetooth-vehicle-control)。

{% note %}
只有车辆控制会通过蓝牙发送命令。当已配对且进行流式传输的车辆在蓝牙范围内时，其通过蓝牙广播的状态也会更新 **锁**、四个车门二进制传感器、**充电口盖**、**前备箱** 和 **后备箱** 遮罩、Cybertruck 卷帘盖以及 **挡位状态** 传感器，与 Teslemetry 的数据流并行。所有其他状态，以及轮询车辆的所有状态，都通过 Teslemetry 的云端连接或数据流获取，即使对于标记为 **是** 的实体也是如此。例外情况是[蓝牙连接传感器](#bluetooth-connectivity-sensors)，它们来自 Home Assistant 自己的蓝牙适配器。当车辆超出蓝牙范围时，其命令使用云端，本地连接无法完成的单个命令会自动回退到云端。能源站点和 Wall Connector 实体不通过车辆蓝牙控制。
{% endnote %}

|域|名称|已启用|数据|蓝牙|
|---|---|---|---|---|
|二进制传感器|自动盲区摄像头|否|流式|否|
|二进制传感器|自动紧急制动关闭|否|流式|否|
|二进制传感器|电池加热器|否|两者|否|
|二进制传感器|盲区碰撞警告提示音|否|流式|否|
|二进制传感器|蓝牙|是|蓝牙|否|
|二进制传感器|蓝牙会话|否|蓝牙|否|
|二进制传感器|BMS 满充|否|流式|否|
|二进制传感器|制动踏板|否|流式|否|
|二进制传感器|车厢过热保护正在制冷|否|轮询|否|
|二进制传感器|蜂窝网络|是|流式|否|
|二进制传感器|充电线缆|是|两者|否|
|二进制传感器|充电启用请求|否|流式|否|
|二进制传感器|充电口寒冷天气模式|否|流式|否|
|二进制传感器|充电器多相|否|两者|否|
|二进制传感器|行车记录仪|否|轮询|否|
|二进制传感器|DC DC|否|流式|否|
|二进制传感器|预热除霜|否|流式|否|
|二进制传感器|驱动轨道|否|流式|否|
|二进制传感器|驾驶员座椅安全带警告|否|流式|否|
|二进制传感器|驾驶员座椅有人|否|流式|否|
|二进制传感器|紧急车道偏离避免|否|流式|否|
|二进制传感器|欧洲车辆|否|流式|否|
|二进制传感器|快充充电器存在|否|流式|否|
|二进制传感器|前排驾驶员车门|是|两者|否|
|二进制传感器|前排驾驶员车窗|是|两者|否|
|二进制传感器|前排乘客车门|是|两者|否|
|二进制传感器|前排乘客车窗|是|两者|否|
|二进制传感器|GPS 状态|否|流式|否|
|二进制传感器|访客模式已启用|否|流式|否|
|二进制传感器|危险警示灯|否|流式|否|
|二进制传感器|远光灯|否|流式|否|
|二进制传感器|Homelink 附近|否|流式|否|
|二进制传感器|空调自动模式|否|流式|否|
|二进制传感器|高压互锁回路故障|否|流式|否|
|二进制传感器|位于收藏地点|是|流式|否|
|二进制传感器|位于家|是|流式|否|
|二进制传感器|位于工作地点|是|流式|否|
|二进制传感器|越野灯条|否|流式|否|
|二进制传感器|行车密码已启用|否|流式|否|
|二进制传感器|预热已启用|否|两者|否|
|二进制传感器|预热|否|轮询|否|
|二进制传感器|后排显示屏空调|否|流式|否|
|二进制传感器|后排驾驶员车门|是|两者|否|
|二进制传感器|后排驾驶员车窗|是|两者|否|
|二进制传感器|后排乘客车门|是|两者|否|
|二进制传感器|后排乘客车窗|是|两者|否|
|二进制传感器|远程启动|否|流式|否|
|二进制传感器|右舵|否|流式|否|
|二进制传感器|预约充电待执行|否|两者|否|
|二进制传感器|座椅通风已启用|否|流式|否|
|二进制传感器|服务模式|否|流式|否|
|二进制传感器|限速|否|流式|否|
|二进制传感器|状态|是|两者|否|
|二进制传感器|超级充电站行程规划器|否|流式|否|
|二进制传感器|胎压警告左前|否|轮询|否|
|二进制传感器|胎压警告右前|否|轮询|否|
|二进制传感器|胎压警告左后|否|轮询|否|
|二进制传感器|胎压警告右后|否|轮询|否|
|二进制传感器|行程充电|否|轮询|否|
|二进制传感器|用户在场|是|轮询|否|
|二进制传感器|Wi-Fi|是|流式|否|
|二进制传感器|雨刮加热|否|流式|否|
|按钮|禁用保持附件电源|是|—|是|
|按钮|启用保持附件电源|是|—|是|
|按钮|闪烁灯光|是|—|是|
|按钮|HomeLink|是|—|是|
|按钮|鸣笛|是|—|是|
|按钮|无钥匙驾驶|是|—|是|
|按钮|播放放屁声|是|—|是|
|按钮|唤醒|是|—|是|
|空调|车厢过热保护|是|两者|是|
|空调|空调|是|两者|是|
|遮罩|充电口盖|是|两者|是|
|遮罩|前备箱|是|两者|是|
|遮罩|天窗|否|轮询|是|
|遮罩|后备箱|是|两者|是|
|遮罩|车窗通风|是|两者|是|
|设备追踪器|位置|是|两者|否|
|设备追踪器|起点|否|流式|否|
|设备追踪器|路线|是|两者|否|
|锁|充电线缆锁|是|两者|是|
|锁|锁|是|两者|是|
|锁|速度限制|是|两者|是|
|媒体播放器|媒体播放器|是|两者|是|
|数字|充电电流|是|两者|是|
|数字|充电限制|是|两者|是|
|数字|太阳能充电下限|是|两者|否|
|选择|座椅制冷左前|是|两者|是|
|选择|座椅制冷右前|是|两者|是|
|选择|座椅加热左前|是|两者|是|
|选择|座椅加热右前|是|两者|是|
|选择|座椅加热后排中央|否|两者|是|
|选择|座椅加热左后|否|两者|是|
|选择|座椅加热右后|否|两者|是|
|选择|座椅加热第三排左侧|否|轮询|是|
|选择|座椅加热第三排右侧|否|轮询|是|
|选择|方向盘加热|是|两者|是|
|传感器|电池电量|是|两者|否|
|传感器|电池续航|是|轮询|否|
|传感器|BMS 状态|否|流式|否|
|传感器|制动踏板位置|否|流式|否|
|传感器|电芯电压最大值|否|流式|否|
|传感器|电芯电压最小值|否|流式|否|
|传感器|充电线缆|否|两者|否|
|传感器|已充入电量|是|两者|否|
|传感器|充电速率|是|轮询|否|
|传感器|充电器电流|是|两者|否|
|传感器|充电器功率|是|两者|否|
|传感器|充电器电压|是|两者|否|
|传感器|充电中|是|两者|否|
|传感器|巡航跟随距离|否|流式|否|
|传感器|巡航设定速度|否|流式|否|
|传感器|当前限速|否|流式|否|
|传感器|直流充电输入能量|否|流式|否|
|传感器|直流充电功率|否|流式|否|
|传感器|目的地|否|两者|否|
|传感器|距到达距离|是|两者|否|
|传感器|驾驶员温度设定|否|轮询|否|
|传感器|预估电池续航|否|两者|否|
|传感器|外观颜色|否|两者|否|
|传感器|快充充电器类型|否|两者|否|
|传感器|前驱动逆变器轴转速|否|流式|否|
|传感器|前驱动逆变器电池电压|否|流式|否|
|传感器|前驱动逆变器散热器温度|否|流式|否|
|传感器|前驱动逆变器电机电流|否|流式|否|
|传感器|前驱动逆变器状态|否|流式|否|
|传感器|前驱动逆变器温度|否|流式|否|
|传感器|前驱动单元实际扭矩|否|流式|否|
|传感器|前驱动单元定子温度|否|流式|否|
|传感器|空调功率状态|否|流式|否|
|传感器|理想电池续航|否|两者|否|
|传感器|车内温度|是|两者|否|
|传感器|左侧温度请求|否|流式|否|
|传感器|累计动能回收能量|否||否|
|传感器|重置后里程|否||否|
|传感器|里程表|否|两者|否|
|传感器|车外温度|是|两者|否|
|传感器|乘客温度设定|否|轮询|否|
|传感器|功率|否|轮询|否|
|传感器|后驱动逆变器轴转速|否|流式|否|
|传感器|后驱动逆变器电池电压|否|流式|否|
|传感器|后驱动逆变器散热器温度|否|流式|否|
|传感器|后驱动逆变器电机电流|否|流式|否|
|传感器|后驱动逆变器状态|否|流式|否|
|传感器|后驱动逆变器温度|否|流式|否|
|传感器|后驱动单元实际扭矩|否|流式|否|
|传感器|后驱动单元定子温度|否|流式|否|
|传感器|左后驱动逆变器轴转速|否|流式|否|
|传感器|左后驱动逆变器电池电压|否|流式|否|
|传感器|左后驱动逆变器散热器温度|否|流式|否|
|传感器|左后驱动逆变器电机电流|否|流式|否|
|传感器|左后驱动逆变器状态|否|流式|否|
|传感器|左后驱动逆变器温度|否|流式|否|
|传感器|左后驱动单元实际扭矩|否|流式|否|
|传感器|左后驱动单元定子温度|否|流式|否|
|传感器|右后驱动逆变器轴转速|否|流式|否|
|传感器|右后驱动逆变器电池电压|否|流式|否|
|传感器|右后驱动逆变器散热器温度|否|流式|否|
|传感器|右后驱动逆变器电机电流|否|流式|否|
|传感器|右后驱动逆变器状态|否|流式|否|
|传感器|右后驱动逆变器温度|否|流式|否|
|传感器|右后驱动单元实际扭矩|否|流式|否|
|传感器|右后驱动单元定子温度|否|流式|否|
|传感器|右侧温度请求|否|流式|否|
|传感器|车顶颜色|否|两者|否|
|传感器|预约充电模式|否|流式|否|
|传感器|预约充电开始时间|否|两者|否|
|传感器|预约出发时间|否|两者|否|
|传感器|辅助驱动单元扭矩命令|否|流式|否|
|传感器|重置后自动驾驶里程|否||否|
|传感器|哨兵模式|是|流式|否|
|传感器|挡位状态|否|两者|否|
|传感器|速度|否|两者|否|
|传感器|到达时电量|否|两者|否|
|传感器|到达时间|是|两者|否|
|传感器|充满电时间|是|两者|否|
|传感器|距到达时间|是|两者|否|
|传感器|距充满电时间|是|两者|否|
|传感器|胎压左前|否|两者|否|
|传感器|胎压右前|否|两者|否|
|传感器|胎压上次测量左前|否|两者|否|
|传感器|胎压上次测量右前|否|两者|否|
|传感器|胎压上次测量左后|否|两者|否|
|传感器|胎压上次测量右后|否|两者|否|
|传感器|胎压左后|否|两者|否|
|传感器|胎压右后|否|两者|否|
|传感器|交通延误|否|两者|否|
|传感器|可用电池电量|否|两者|否|
|传感器|驱动单元扭矩命令|否|流式|否|
|开关|自动座椅空调左侧|是|两者|是|
|开关|自动座椅空调右侧|是|两者|是|
|开关|自动方向盘加热|是|两者|是|
|开关|充电|是|两者|是|
|开关|太阳能充电|是|两者|否|
|开关|除霜|是|两者|是|
|开关|访客模式|是|流式|是|
|开关|哨兵模式|是|两者|是|
|开关|代客模式|是|两者|是|
|更新|更新|是|两者|是|

### 能源站点
|域|名称|已启用|数据|
|---|---|---|---|
|二进制传感器|Backup capable|是|轮询|
|二进制传感器|Contactor closed|是|本地|
|二进制传感器|ESCAN firmware updating|是|本地|
|二进制传感器|Grid OK|是|本地|
|二进制传感器|Grid services active|是|轮询|
|二进制传感器|Grid services enabled|是|轮询|
|二进制传感器|Grid status|是|轮询|
|二进制传感器|Microgrid OK|是|本地|
|二进制传感器|PW3CAN firmware updating|是|本地|
|二进制传感器|Site manager running|是|本地|
|二进制传感器|Site running|是|本地|
|二进制传感器|Storm watch active|是|轮询|
|日历|Buy tariff|是|轮询|
|日历|Sell tariff|是|轮询|
|数字|Backup reserve|是|轮询|
|数字|Off grid reserve|是|轮询|
|选择|Allow export|是|轮询|
|选择|Operation mode|是|轮询|
|传感器|Battery power|是|轮询|
|传感器|Conductor power|否|本地|
|传感器|Consumer imported from battery|否|轮询|
|传感器|Consumer imported from generator|否|轮询|
|传感器|Consumer imported from grid|否|轮询|
|传感器|Consumer imported from solar|否|轮询|
|传感器|Generator exported|是|轮询|
|传感器|Generator power|否|轮询|
|传感器|Grid exported|是|轮询|
|传感器|Grid exported from battery|否|轮询|
|传感器|Grid exported from generator|否|轮询|
|传感器|Grid exported from solar|否|轮询|
|传感器|Grid imported|否|轮询|
|传感器|Grid power|是|轮询|
|传感器|Grid services exported|否|轮询|
|传感器|Grid services imported|否|轮询|
|传感器|Grid services power|是|轮询|
|传感器|Home usage|是|轮询|
|传感器|Island status|是|轮询|
|传感器|Load power|是|轮询|
|传感器|Percentage charged|是|轮询|
|传感器|PV string A current|是|本地|
|传感器|PV string A voltage|是|本地|
|传感器|PV string B current|是|本地|
|传感器|PV string B voltage|是|本地|
|传感器|PV string C current|是|本地|
|传感器|PV string C voltage|是|本地|
|传感器|PV string D current|是|本地|
|传感器|PV string D voltage|是|本地|
|传感器|PV string E current|是|本地|
|传感器|PV string E voltage|是|本地|
|传感器|PV string F current|是|本地|
|传感器|PV string F voltage|是|本地|
|传感器|Solar exported|否|轮询|
|传感器|Solar generated|是|轮询|
|传感器|Solar power|是|轮询|
|传感器|Solar RGM power|否|本地|
|传感器|Version|是|轮询|
|传感器|VPP backup reserve|是|轮询|
|开关|Allow charging from grid|是|轮询|
|开关|Storm watch|是|轮询|

### 壁挂式充电桩（Wall connector）

|域|名称|已启用|数据|
|---|---|---|---|
|传感器|Energy delivered|是|流式传输|
|传感器|Fault state|否|轮询|
|传感器|Power|是|轮询|
|传感器|State|是|轮询|
|传感器|Vehicle|是|轮询|

### 元数据

|域|名称|已启用|数据|
|---|---|---|---|
|传感器|Teslemetry credits|是|流式传输|

{% include integrations/actions.md %}

## 太阳能充电

{% labs %}
需要 **Charge on solar** Labs 预览功能。请在 {% my labs title="**Settings** > **System** > **Labs**" %} 中启用它。
{% endlabs %}

太阳能充电（Charge on solar）可让您的 Tesla 车辆在家庭有富余太阳能电力时继续充电，并在富余电力耗尽后再次暂停。当您的 Teslemetry 账户已授予 `Vehicle commands` 权限范围时，启用 **Charge on solar** Labs 预览功能会为每辆车添加两个实体：

- 一个 **Charge on solar** 开关，用于开启或关闭该模式。
- 一个 **Charge on solar lower limit** 数字实体，用于设置即使没有太阳能时车辆仍会充电到的电池百分比，以免电量过低。

太阳能充电没有单独的上限实体。它复用车辆现有的 **Charge limit** 数字实体作为上限，因此下限永远不会被设置为高于该值。如果您将充电上限降低到当前下限以下，下限会在车辆的下一次更新时随之降低。

如果您禁用该 Labs 预览功能，或 `Vehicle commands` 权限范围不再被授予，这两个实体都会被移除，直到它们再次可用。

## 能源仪表盘

Tesla Fleet API 仅提供 Powerwall 和太阳能产品的功率数据。这意味着它们无法直接用于能源仪表盘。

可以使用[模板传感器（Template Sensor）](/home-assistant/integrations/template/)从 `Battery power` 和 `Grid power` 传感器计算能量流动，将正负值分离为正向输入和输出值。
然后，`Load power`、`Solar power` 以及模板传感器可以使用 [Riemann Sum](/home-assistant/integrations/integration/) 将其瞬时功率（kW）值转换为累计能量值（kWh），
随后即可在能源仪表盘中使用。

## 数据更新

Teslemetry 根据产品不同，通过流式传输或轮询方式提供数据。上方实体表格中的 **数据** 列显示了每个实体的更新方式：

- **流式传输（Streaming）**：数值通过实时流实时到达。
- **轮询（Polling）**：数值来自 Teslemetry 缓存的车辆数据。
- **两者（Both）**：数值可以通过流式传输或轮询到达，取决于车辆及其配置。
- **本地（Local）**：数值通过本地网络直接从您的 Powerwall 轮询获取。这些实体仅存在于已配对[本地 Powerwall 控制](#local-powerwall-control)的能源站点。
- **—**（破折号）：该实体不报告数据。按钮发送命令，因此没有数据来源。

### 车辆数据

大多数车辆会将其数据实时流式传输到 Home Assistant。流式传输没有按次更新的成本，并且集成会为您设置和管理它。这些车辆不会在上方表格中获得标记为 **轮询** 的实体，因为那会产生持续命令点数的成本。

不支持流式传输的旧款车辆（某些 2021 年之前的 Model S 和 Model X 车辆）会获得除上方表格中标记为 **流式传输** 之外的所有实体。Teslemetry 在云端处理这些数据的轮询，作为您订阅的一部分，大约每 15 分钟一次；如果车辆符合 Tesla 的轮询折扣条件，则大约每 90 秒一次。

集成不会唤醒处于休眠状态的车辆来获取数据。更新会暂停，直到车辆自行唤醒或您与其交互。

### 能源站点数据

能源站点的实时状态、站点信息、电价和能源历史通过 Teslemetry 数据流到达。如果您已将 Powerwall 配对用于[本地控制](#local-powerwall-control)，Home Assistant 还会每 5 秒通过本地网络直接读取其实时数值，并每 30 秒读取其备用储备和运行模式。每当无法连接到您的 Powerwall 时，Home Assistant 会改用云端数值。实体可用性仍遵循 Teslemetry 数据流。

对于已配对[本地 Powerwall 控制](#local-powerwall-control)的能源站点，标记为 **本地** 的本地状态实体（例如 **Grid OK**）每 10 秒从您的 Powerwall 状态轮询一次。太阳能组串实体（例如 **PV string A voltage**）每 30 秒从您的 Powerwall 轮询一次。

每个壁挂式充电桩的 **Energy delivered** 传感器是它在当天（按站点所在时区）输送的能量。当站点的壁挂式充电桩正在充电时，Teslemetry 会流式传输该数据，并在充电停止后再传输一次。充电会话计入其开始的那一天，因此持续过午夜的会话会计入前一天。

## 已知限制

-   **车辆休眠：** 集成不会主动唤醒车辆来获取数据。但是，发送命令（例如锁定、解锁或空调控制）会唤醒车辆。
-   **速率限制：** 虽然 Teslemetry 会处理与 Tesla 之间的上游速率限制，但来自激进自动化的过度轮询或命令使用可能会遇到临时的 API 限制。
-   **虚拟密钥：** 有关何时需要虚拟密钥，请参阅[前提条件](#prerequisites)。要进行设置，请按照 [Teslemetry Console](https://teslemetry.com/console) 上的说明操作。
-   **太阳能充电的假定状态：** Tesla 的 API 目前不会从车辆反馈太阳能充电的状态，因此 **Charge on solar** 开关及其下限数字实体显示的是您发送的最后一条命令的状态，而不是来自车辆的确认反馈。

## 故障排除

### 无效令牌

如果您的 Teslemetry 身份验证令牌失效或过期，Home Assistant 会提示您重新进行身份验证。这通常需要通过集成的配置流程重新登录。

### 超时

超时可能由于 Home Assistant、Teslemetry、Tesla 或车辆本身之间的连接问题而发生（例如，车辆处于蜂窝信号较差的区域）。这些通常是暂时的。如果超时持续存在，请联系 `support@teslemetry.com`。

### 超出流式传输配额

每个 Teslemetry 套餐都为每辆车提供流式传输配额。如果 Home Assistant 为某辆车请求的流式传输配置超出了该配额，Teslemetry 会拒绝该配置，并且 Home Assistant 会提出一个指明该车辆的修复问题。被拒绝配置中的流式传输数值不会更新。要解决此问题，请至少执行以下操作之一，然后重新加载集成：

- 禁用该车辆中您不需要的实体，以便 Home Assistant 停止请求它们的字段。
- 在 [Teslemetry Console](https://teslemetry.com/console) 中该车辆的 **Fields** 页面上，移除字段或提高其 **Minimum Interval Seconds**。当被移除字段的实体处于启用状态时，Home Assistant 会再次请求该字段。
- 将车辆升级到更高的 Teslemetry 套餐。

## 示例

### 常见用例

-   **太阳能充电：** 根据富余太阳能发电量自动调节车辆的充电电流或状态，以最大限度地利用可再生能源。
-   **智能预热：** 使用日历事件或基于时间的触发器，在您出发前预热车辆座舱温度。
-   **自动车库门：** 当您在导航中接近家时自动打开车库门。

### 自动化

**根据太阳能发电量自动充电**

```yaml
automation:
  - alias: "Charge Tesla from Solar"
    trigger:
      - trigger: numeric_state
        entity_id: sensor.home_solar_power
        above: 3000
    actions:
      - action: switch.turn_on
        target:
          entity_id: switch.my_tesla_charge
      - action: number.set_value
        target:
          entity_id: number.my_tesla_charge_current
        data:
          value: 16
```

**在日历事件前预热车辆**

```yaml
automation:
  - alias: "Precondition for Work"
    trigger:
      - trigger: calendar
        event: start
        offset: "-00:15:00"
        entity_id: calendar.work
    actions:
      - action: climate.turn_on
        target:
          entity_id: climate.my_tesla_climate
```

### 蓝图

**根据导航打开车库门**

使用到达距离传感器准确判断您何时接近特定位置（例如您的家），并打开车库门或其他盖板（cover）实体。需要您正在导航至目的地，即使您不需要路线指引。

```yaml
blueprint:
  name: Teslemetry Garage Door Opener
  author: Brett Adams
  description: Opens a garage door when your Tesla is approaching
  domain: automation
  input:
    distance_to_arrival_entity:
      name: Distance to arrival entity
      selector:
        entity:
          filter:
            - integration: teslemetry
              domain: sensor
              device_class: distance
    distance_to_arrival:
      name: Distance to arrival value to trigger open
      selector:
        number:
          min: 0
          max: 100
          step: any
          mode: box
    route_entity:
      name: Route entity
      selector:
        entity:
          filter:
            - integration: teslemetry
              domain: device_tracker
    route_zone:
      name: Route destination
      selector:
        entity:
          filter:
            - domain: zone
    cover_entity:
      name: Garage door entity
      selector:
        entity:
          filter:
            - domain: cover
trigger:
  - trigger: numeric_state
    entity_id:
      - !input distance_to_arrival_entity
    below: !input distance_to_arrival
    above: 0
condition:
  - condition: zone.in_zone
    target:
      entity_id: !input route_entity
    options:
      zone: !input route_zone
actions:
  - action: cover.open_cover
    target:
      entity_id: !input cover_entity
mode: restart
```
