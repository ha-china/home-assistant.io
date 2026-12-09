---
description: Home Assistant 的 IntelliFire 壁炉集成使用说明。
ha_release: 2022.2
ha_domain: intellifire
---

IntelliFire Wi-Fi 壁炉模块为多种壁炉提供基于应用和 Alexa 的控制。这些模块会在网络上暴露一个未加密的 HTTP 端点，提供状态信息。本集成会读取该 URL，并创建一组显示壁炉当前状态的传感器。

{% include integrations/config_flow.md %}

## 配置选项

集成设置完成后，你可以配置它与壁炉的通信方式。前往 {% my integrations title="**设置** > **设备与服务**" %}，选择 **IntelliFire** 集成，然后选择 **配置**。

该集成提供以下配置选项：

{% configuration_basic %}
Read data from:
    description: "选择是从本地网络还是从云端读取壁炉状态数据。本地（Local）直接从你网络中的壁炉读取，而云端（Cloud）则从 IntelliFire 的服务器读取。"
Send commands to:
    description: "选择是通过本地网络还是通过云端发送控制命令。本地（Local）直接向你网络中的壁炉发送命令，而云端（Cloud）则通过 IntelliFire 的服务器转发命令。"
{% endconfiguration_basic %}

{% tip %}
有些人发现他们的壁炉硬件会优先使用云端通信，使用本地控制时可能会遇到超时。如果遇到连接问题，可以尝试将受影响的端点切换为云端（Cloud）。
{% endtip %}

## API 凭据

要完整配置 IntelliFire 集成，你需要输入你的 IntelliFire 凭据，也就是你在移动应用中使用的凭据。

### 实体（entity）

以下可控实体可用：

### 开关（Switch）

- **Flame（火焰）** - 打开/关闭壁炉。
- **Pilot Light（长明火）** - 打开/关闭长明火。

### 风扇（Fan）

如果你的设备配有风扇，则会出现此条目。有 5 种可能的风扇控制值：

- `0%` - 关闭
- `25%` - 安静
- `50%` - 低速
- `75%` - 中速
- `100%` - 高速

### 气候（Climate）

- **Thermostat（恒温器）** - 如果你的设备具有恒温控制功能，则会出现此实体。


### 灯光（Light）

如果设备配有灯光，该集成会提供一个灯光实体。

### 数字（Number）

该集成使用数字（Number）实体来控制火焰高度。有效的火焰高度值为 `1-5`。

### 传感器类型

以下传感器在处理开/关状态时以**二进制传感器（binary sensor）**形式提供。

### 二进制传感器

- **Flame Sensor（火焰传感器）**：火焰是否已点燃。
- **Pilot Light Sensor（长明火传感器）**：长明火是否已打开。
- **Timer Sensor（定时器传感器）**：睡眠定时器是否已开启。
- **Thermostat Sensor（恒温器传感器）**：恒温器是否已开启。

### 传感器（Sensor）

- **Flame Height（火焰高度）**：火焰高度的数值指示，`1` 为最低档，`5` 为最高档。
- **Temperature（温度）**：壁炉遥控器读取的当前环境温度。
- **Target Temperature（目标温度）**：如果恒温器已启用，这是壁炉将尝试达到的目标温度，由遥控器测量。
- **Fan Speed（风扇速度）**：风扇速度的数值指示。
- **Timer End Time（定时器结束时间）**：如果睡眠定时器已启用，这是它将结束的时间。

### 诊断传感器

- **Connection Quality（连接质量）** - 本地网络连接质量 _（[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)）_。
- **Downtime（停机时间）** - 设备停机时间。如果当前没有停机，将显示 `Unknown`。
- **ECM Latency（ECM 延迟）** - 电子控制模块（ECM）延迟值 _（默认禁用）_。
- **IP** - 设备的 IP 地址。
- **Uptime（运行时间）** - 设备运行时间。
- **Errors（错误）** - 错误状态（见下文）

#### 二进制错误传感器

以下是各种诊断错误传感器及其含义的说明：

*以下内容详细介绍了 IntelliFire Android 应用中显示的各种错误状态及其相关描述。*

 - **Accessory（配件）** - 你的设备检测到 AUX 端口或配件无法正常工作。请联系你的经销商并报告此问题。
 - **Disabled（已禁用）** - 设备已安全禁用：你的设备已被禁用。请联系你的经销商并报告此问题。
 - **ECM Offline（ECM 离线）** - ECM 已离线。
 - **Fan（风扇）** - 风扇错误。你的设备检测到某个配件无法正常工作。请联系你的经销商并报告此问题。
 - **Fan Delay（风扇延迟）** - 风扇信息：风扇将在 3 分钟内启动。你的设备内置了延迟功能，可防止风扇在设备启动后的前 3 分钟内运行。这样可以让空气在循环前先被加热。
 - **Flame（火焰）** - 长明火错误。你的设备已被安全禁用。请联系你的经销商并报告此问题。
 - **Lights（灯光）** - 灯光错误。你的设备检测到某个配件无法正常工作。请联系你的经销商并报告此问题。
 - **Maintenance（维护）** - 维护：你的设备需要进行例行维护检查。请联系你的经销商，以确保你的设备保持最佳运行状态。
 - **Offline（离线）** - 你的设备当前处于离线状态。
 - **Pilot Flame（长明火）** - 长明火错误：你的设备已被安全禁用。请联系你的经销商并报告此问题。
 - **Soft Lock Out（软锁定）** - 抱歉，你的设备未能启动。请按下 Flame ON（火焰开启）重试。


### 故障排除

IFT 模块可能会出现各种导致其无法运行的问题。其中一些已得到制造商确认，另一些则似乎是随机出现的。尝试重置模块时有两种方法：

#### 启用调试

要开启调试日志，请修改 `/config` 目录中的 {% term "`configuration.yaml`" %} 文件，并添加以下内容：


```yaml
logger:
  logs:
   homeassistant.components.intellifire: debug
   intellifire4py: debug
```

#### 执行软重置

[iftapi.net/webaccess](http://iftapi.net/webaccess/login.html) 提供了一个调试网页界面。在这里登录后，导航到你的单个壁炉设备，然后按如下方式执行 **Soft Reset（软重置）**：

![soft_reset.png](/home-assistant/images/integrations/intellifire/soft_reset.png)

在某些情况下，这会恢复对壁炉的控制，但如果无效，最好尝试以下方法。

#### 断电重启

重置 IFT 模块最可靠的方法就是直接将其断电重启。这种方法几乎每次都有效。
