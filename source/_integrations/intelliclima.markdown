---
description: 用于 Fantini Cosmi IntelliClima Ecocomfort 2.0 和 Ecocomfort 3 通风设备的集成。
ha_release: 2026.3
ha_domain: intelliclima
related:
  - url: https://www.fantinicosmi.it/en/
    title: Fantini Cosmi
---

**IntelliClima** {% term integration %} 可将您的 [Fantini Cosmi](https://www.fantinicosmi.it/en/) Ecocomfort 2.0 和 Ecocomfort 3 通风设备连接到 Home Assistant。您可以控制风扇转速和气流方向，监测温度、湿度和空气质量，并根据传感器读数和时间计划实现通风自动化。

## 支持的设备

以下设备已知可被该集成支持：

- 固件版本为 0.6.8 的 Ecocomfort 2.0
- 固件版本为 0.8.5 和 0.9.6 的 Ecocomfort 3

这些是经过测试的固件版本，并非最低固件要求。

## 前提条件

在设置此集成之前，您必须在 IntelliClima+ 手机应用中完成以下步骤：

1. 在您的智能手机（iOS 或 Android）上安装 IntelliClima+ 应用。
2. 创建一个账户或登录您现有的账户。
3. 通过蓝牙将您的 Ecocomfort 设备添加到应用中。
4. 在应用中完成设备设置和配置（例如网络连接或设备名称）。
5. 确认设备在 IntelliClima+ 应用中显示为在线（Online）。

一旦您的设备在 IntelliClima+ 应用中完成设置并正常响应，您就可以将该集成添加到 Home Assistant。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Username:
    description: "与您的 IntelliClima+ 账户关联的用户名。"
Password:
    description: "您的 IntelliClima+ 账户的密码。"
{% endconfiguration_basic %}

## 支持的功能

**IntelliClima** 集成为每台发现的 Ecocomfort 2.0 或 Ecocomfort 3 设备提供以下实体。

### 二进制传感器

- **Filter Cleaning Required**（需要清洁滤网）
  - **描述**：指示设备的滤网是否需要清洁。
  - **设备类别**：Problem（故障）
  - **实体类别**：Diagnostic（诊断）
  - **备注**：对于 Ecocomfort 2.0，如果在 IntelliClima+ 应用中关闭了滤网跟踪，则此实体不可用。Ecocomfort 3 通过其设备状态直接报告滤网警告。
  - **适用设备**：Ecocomfort 2.0 和 Ecocomfort 3

以下诊断二进制传感器用于显示 **Fan**（风扇）实体为何可能以与您设置不同的转速运行。

- **Boost**（增强）
  - **描述**：指示设备是否处于增强模式，该模式会使风扇以高于最高可选转速运行。增强期间 **Fan** 实体显示转速 **4**。
  - **实体类别**：Diagnostic（诊断）
  - **适用设备**：Ecocomfort 2.0 和 Ecocomfort 3

- **Night mode**（夜间模式）
  - **描述**：指示夜间模式是否激活，该模式将风扇限制为睡眠转速。夜间模式激活期间 **Fan** 实体显示转速 **1**。
  - **实体类别**：Diagnostic（诊断）
  - **适用设备**：Ecocomfort 2.0 和 Ecocomfort 3

- **Advanced control**（高级控制）
  - **描述**：指示在 IntelliClima+ 应用中设置的高级控制阈值是否已触发，该模式会使风扇转速提高一档。
  - **实体类别**：Diagnostic（诊断）
  - **适用设备**：Ecocomfort 2.0 和 Ecocomfort 3

- **Automatic speed control**（自动转速控制）
  - **描述**：指示设备是否自行选择风扇转速，可以是在 **auto**（自动）预设模式下根据其传感器，也可以是根据在 IntelliClima+ 应用中设置的每周程序。当您自行设置转速时，它会关闭。
  - **实体类别**：Diagnostic（诊断）
  - **适用设备**：Ecocomfort 2.0 和 Ecocomfort 3

### 风扇

- **Fan**（风扇）（主控制实体）
  - **描述**：控制通风系统的运行模式和转速。该实体显示设备报告的当前转速档位，可能与您设置的转速不同，例如在增强模式或夜间模式期间。
  - **支持的预设模式**：
    - **auto**（自动）：完全自动模式，遵循应用内程序和传感器阈值来控制转速和方向模式。自行设置转速会离开 **auto** 预设，而 **Fan Direction Mode**（风扇方向模式）保持为 **sensor**（传感器）。
  - **转速控制**：关闭和 4 个转速档位。在自动化中，`fan.set_percentage` 动作将每个转速映射为 25%、50%、75% 和 100%。
    - **关闭**
    - **1**：睡眠（Sleep）
    - **2**：低速（应用内为 Vel1）
    - **3**：中速（应用内为 Vel2）
    - **4**：高速（应用内为 Vel3），增强模式期间也会显示
  - **适用设备**：Ecocomfort 2.0 和 Ecocomfort 3

### 选择

- **Fan Direction Mode**（风扇方向模式）
  - **描述**：选择通风系统的方向运行模式。当您更改方向模式时，如果设备已经以固定转速运行，集成会保持当前风扇转速。如果您在设备关闭时，或在 **Fan** 实体处于 **auto** 预设（没有固定转速）时更改方向模式，风扇将以转速 **1**（睡眠）启动。
  - **支持的选项**：
    - **forward**（正向）：送风模式（向室内送入空气）
    - **reverse**（反向）：排风模式（将空气排出室外）
    - **alternate**（交替）：交替模式（在送风和排风之间循环）
    - **sensor**（传感器）：基于传感器的模式，使用应用中配置的传感器阈值，超过阈值时以固定转速运行。对应应用中的 Manual sensor（手动传感器）模式。当 **Fan** 实体处于 **auto** 预设时，也会显示此选项。
  - **适用设备**：Ecocomfort 2.0 和 Ecocomfort 3

### 传感器

当设备没有某个传感器的读数时，该传感器显示为未知（unknown）。

- **Temperature**（温度）
  - **描述**：设备检测到的当前室内环境温度。
  - **单位**：°C
  - **测量类型**：温度
  - **适用设备**：Ecocomfort 2.0 和 Ecocomfort 3

- **Humidity**（湿度）
  - **描述**：设备检测到的当前室内相对湿度。
  - **单位**：%
  - **测量类型**：湿度
  - **适用设备**：Ecocomfort 2.0 和 Ecocomfort 3

- **VOC (Volatile Organic Compounds)**（挥发性有机化合物）
  - **描述**：基于检测到的挥发性有机化合物的空气质量指标。
  - **单位**：ppm（百万分率）
  - **测量类型**：空气质量/VOC 浓度
  - **备注**：数值越高表示空气质量越差，并可能触发自动通风调节。
  - **适用设备**：Ecocomfort 2.0

- **Estimated carbon dioxide**（估算二氧化碳）
  - **描述**：由挥发性有机化合物推导出的估算二氧化碳（eCO₂）浓度。
  - **单位**：ppm（百万分率）
  - **测量类型**：估算二氧化碳
  - **备注**：这是估算值，并非直接的二氧化碳测量值。溶剂和烹饪也会影响读数。
  - **适用设备**：Ecocomfort 3

## 数据更新

**IntelliClima** 集成使用**云端轮询**来获取设备状态。默认情况下，该集成每 1 分钟{% term polling "polling polls 轮询" %}一次 IntelliClima 云端 API，以获取当前设备状态、传感器读数和配置。

这意味着：
- Home Assistant 设备需要有效的互联网连接。
- 您的 Ecocomfort 设备必须连接到互联网并已注册到 IntelliClima+ 服务。
- 数据更新受云端 API 的可用性和延迟限制。

## 示例

### 基于空气质量的自动通风

以下自动化根据 VOC 传感器读数调整风扇转速。请将 `sensor.ecocomfort_2_voc` 和 `fan.ecocomfort_2` 替换为您自己的实体 ID。

```yaml
automation:
  - alias: "Adjust ventilation by air quality"
    description: "Increase ventilation when VOC levels are high"
    triggers:
      - trigger: numeric_state
        entity_id: sensor.ecocomfort_2_voc
        above: 300        
        for:
          minutes: 2
    actions:
      - action: fan.set_percentage
        target:
          entity_id: fan.ecocomfort_2
        data:
          percentage: 75

  - alias: "Reduce ventilation when air quality improves"
    description: "Lower ventilation speed when VOC levels normalize"
    triggers:
      - trigger: numeric_state
        entity_id: sensor.ecocomfort_2_voc
        below: 150
    actions:
      - action: fan.set_percentage
        target:
          entity_id: fan.ecocomfort_2
        data:
          percentage: 25
```

### 基于时间的通风计划

创建一个昼夜通风计划，在夜间以高速运行，白天以低速运行：

```yaml
automation:
  - alias: "Nighttime high-speed ventilation"
    description: "Run ventilation at high speed during night for air exchange"
    triggers:
      - trigger: time
        at: "22:00:00"
    actions:
      - action: fan.set_percentage
        target:
          entity_id: fan.ecocomfort_2
        data:
          percentage: 100

  - alias: "Daytime low-speed ventilation"
    description: "Reduce ventilation during day when people are home"
    triggers:
      - trigger: time
        at: "07:00:00"
    actions:
      - action: fan.set_percentage
        target:
          entity_id: fan.ecocomfort_2
        data:
          percentage: 25
```

## 已知限制

此集成基于对 IntelliClima+ 云端 API 的逆向工程通信。IntelliClima+ 服务没有提供官方的公开 API 文档。这意味着：

- API 稳定性：如果 Fantini Cosmi 更改其云端 API 通信协议或端点，此集成可能会停止工作。需要更新才能恢复功能。
- 功能支持：仅实现了经过逆向工程的功能和命令。Fantini Cosmi 未来添加的功能可能无法立即通过此集成使用。
- 云端依赖：此集成需要有效的互联网连接以及对 Fantini Cosmi 云服务器的访问。它无法在仅本地通信的情况下运行。
- 设备支持：已测试固件版本为 0.6.8 的 Ecocomfort 2.0 以及固件版本为 0.8.5 和 0.9.6 的 Ecocomfort 3。其他 Ecocomfort 型号尚未验证。
- Ecocomfort 3 设置：季节、自由制冷、传感器阈值和校准偏移必须在 IntelliClima+ 应用中配置。此集成不提供这些设置的实体。

## 故障排除

### 启用调试

要开启调试日志，请查看[关于启用调试日志和诊断的文档](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)。要进行完整调试，您可能还需要为外部 `pyintelliclima` 库启用调试，方法是修改 `/config` 目录中的 {% term "`configuration.yaml`" %} 文件并添加以下内容：

```yaml
logger:
  logs:
   homeassistant.components.intelliclima: debug
   pyintelliclima: debug
```

### 设备显示离线或无响应

#### 症状：设备离线，且在 IntelliClima+ 应用中显示为不可用

集成无法通过 IntelliClima+ 云服务与您的 Ecocomfort 设备通信。

#### 解决方法

请尝试以下步骤：

1. 在 IntelliClima+ 应用中检查设备状态：打开 IntelliClima+ 手机应用，确认您的 Ecocomfort 设备显示为“在线（Online）”且可响应。

2. 检查您的互联网连接：确保您的 Home Assistant 设备和 Ecocomfort 设备都具有稳定的互联网连接。

3. 对设备进行断电重启：
   - 在电源处关闭 Ecocomfort 设备 30 秒。
   - 重新打开设备，等待 2-3 分钟让其重新连接。

4. 通过 IntelliClima+ 应用重启：
   - 在智能手机上打开 IntelliClima+ 应用。
   - 找到您的 Ecocomfort 设备。
   - 如果可用，使用应用的重启功能。对于 Ecocomfort 2.0，前往 Settings > ECOCOMFORT 2.0 MANAGEMENT > RESTART
   ECOCOMFORT。
   - 等待设备重新上线。

5. 检查 Home Assistant 日志：在 Home Assistant 日志中查找错误消息，以获取有关连接失败的更多详细信息：
   - 前往 {% my logs title="**Settings** > **System** > **Logs**" %}。
   - 搜索 "intelliclima" 相关消息。

### 集成身份验证失败

#### 症状：设置期间出现“Invalid authentication”（身份验证无效）错误

您的 IntelliClima+ 账户凭据不正确，或与 Fantini Cosmi 服务的身份验证失败。

#### 解决方法

1. 验证凭据：仔细检查您的电子邮件/用户名和密码是否正确。
2. 检查账户状态：确保您的 IntelliClima+ 账户处于活动状态且未被锁定。
3. 在手机应用中尝试：打开 IntelliClima+ 应用并登录，以确认您的凭据有效。

### 身份验证后未找到设备

#### 症状：验证账户时出现“No devices found”（未找到设备）或设置失败

集成已成功通过身份验证，但在您的账户中未找到 Ecocomfort 设备。

#### 解决方法

1. 验证设备已设置：打开 IntelliClima+ 手机应用，确认您的 Ecocomfort 设备已列出并显示为“在线（Online）”。
2. 检查设备状态：确保设备已通电并连接到互联网（通电后可能需要几分钟）。
3. 重新添加设备：如果设备未出现，请尝试在 IntelliClima+ 应用中将其移除后重新添加。
4. 等待同步：在 IntelliClima+ 应用中进行更改后，请等待几分钟再重试 Home Assistant 集成设置。

### 响应时间慢或更新延迟

#### 症状：风扇命令执行时间很长，或传感器数据陈旧

云端轮询会在命令执行和数据更新中引入延迟。

#### 解决方法

1. 检查互联网连接：确保您的 Home Assistant 设备和 Ecocomfort 设备都具有稳定、快速的互联网连接。
2. 检查云服务状态：Fantini Cosmi 的云服务偶尔可能会出现速度变慢的情况。请几分钟后再试。
3. 监控轮询间隔：默认情况下，该集成每 1 分钟轮询一次。如果实时响应至关重要，您可以设置不依赖频繁更新的本地自动化。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}

从 Home Assistant 中删除该集成后，您可以继续通过 IntelliClima+ 应用正常使用您的设备。

## 支持与贡献

如果您遇到故障排除部分未涵盖的问题，或者有改进建议，请提交 issue 并标记作者。

对于拥有其他 Ecocomfort 设备型号并希望添加支持的用户，欢迎贡献。可以通过逆向工程或官方 API 文档，为底层 [`pyintelliclima`](https://github.com/dvdinth/pyintelliclima) 库添加对更多型号的支持。
