---
description: 集成 Bosch 报警主机。
ha_release: 2025.4
ha_domain: bosch_alarm
---

**Bosch Alarm Panel** {% term integration %} 允许您将 [Bosch Alarm Panel](https://www.boschsecurity.com) 连接到 Home Assistant，以控制和监控您的 Bosch 报警主机。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
    description: "您报警主机的 IP 地址。您可以在路由器中找到它，或在 A-Link Plus / RPS 中找到。"
Port:
    description: "您的报警主机使用的端口。通常为 7700，除非在配置报警主机时进行了更改。"
Password:
    description: "为您的报警主机设置的自动化密码。可以在 A-Link Plus 或 RPS 中找到。由 AMAX、B 和 G 系列报警主机使用。"
User code:
    description: "此集成与报警主机通信时所使用的用户码。通常就是您通过键盘布防或撤防报警主机时使用的码。由 Solution 系列报警主机使用。"
Installer code:
    description: "您的报警主机的安装员码。可以在 A-Link Plus 中找到。由 AMAX 系列报警主机使用。"

{% endconfiguration_basic %}

{% important %}
由于 _Mode 2_ 自动化用户拥有“超级用户”权限，它会绕过常规配置的报警密码：通过集成进行布防/撤防时，_不会_ 提示您输入 _User_ 码。
{% endimportant %}

## 支持的设备

- _Solution 2000/3000/4000_
- B 系列：_B3512/B4512/B5512/B6512_
- G 系列：_B8512G/B9512G_
- _AMAX 2100/3000/4000_
- _D7412GV4/D9412GV4_ [^1]

[^1]: 固件 2.0+

## 提供的实体

提供以下 {% term entities %}：

- [Alarm Control Panel](#alarm-control-panel)
- [Binary Sensor](#binary-sensor)
- [Sensor](#sensor)
- [Switch](#switch)

### Alarm Control Panel

此集成为每个已配置的区域添加一个 Alarm Control Panel 设备，可以发出布防/撤防命令。
该实体报告状态，例如 _disarmed_（已撤防）或 _armed_away_（外出布防）。
 
### Binary Sensor

为报警主机上配置的每个防区添加一个二进制传感器。

为每个区域添加两个二进制传感器，用于指示其是否可以外出布防或在家布防。

### Sensor

为每个区域提供一个传感器，列出当前处于故障状态的防区数量。

为以下每种报警类型提供一个传感器，显示该报警的健康状况：

- 火警
- 燃气
- 入侵

传感器的状态可以是以下之一：

- 无问题
- 故障（Trouble）

  这些信号表示系统内部出现故障或失效。这些信号通常指向某些问题，如果不加以解决，可能导致整个系统失效。例如，断线或烟雾探测器故障可能会触发故障信号。这些信号通常需要及时处理，以确保系统继续按预期工作。

- 监管（Supervisory）

  这些信号与需要关注但不会立即失效的系统组件有关。它们通常不紧急，表示系统中的某些部分需要维护或运行欠佳。这些信号可能包括已关闭的阀门或停用的灭火器。

- 报警

  报警当前已触发。

### Switch

为报警主机上配置的每个输出添加一个开关。请注意，对于某些报警主机，只有类型设置为 **remote output** 的输出才能通过 _Mode 2_ API 进行控制。

每扇门添加三个开关，用于锁门、设防或临时解锁。

{% include integrations/actions.md %}

## 身份验证

_Mode 2_ API 的主要身份验证方式是 _Automation_ 密码。它长度至少为 10 个字符，并且与 _User_ 码不同——后者是用于布防/撤防报警主机的较短数字密码。
集成会提示输入所需的密码，具体取决于报警主机的类型。

| 报警主机 | 码         |
| -------- | ---------- |
| Solution | User [^2]  |
| B 系列   | Automation |
| G 系列   | Automation |
| AMAX     | 两者       |

[^2]: 如果您希望与历史事件交互，该用户需要拥有“主码功能”权限。

{% important %}
由于 _Mode 2_ 自动化用户拥有“超级用户”权限，它会绕过常规配置的报警密码：通过集成进行布防/撤防时，_不会_ 提示您输入 _User_ 码。
{% endimportant %}

## 数据更新

**Bosch Alarm** {% term integration %} 每 30 秒从设备获取一次数据。
较新的设备和固件版本支持推送数据，而无需依赖 {% term polling %}。
在启动时，集成会检查您的报警主机是否支持推送数据更新，如果不支持，则回退到 {% term polling %}。

## 示例

### 走进房间时打开灯光


```yaml
automation:
  - alias: "Turn on light when walking into room"
    triggers:
      - trigger: state
        entity_id:
          - binary_sensor.bosch_solution_3000_bedroom
        to: "on"
    actions:
      - action: light.turn_on
        target:
          entity_id: light.bedroom_light


```


## 重新配置

此集成支持重新配置，因此可以在配置完成后更改 IP 地址等配置。

## 故障排除

### Bosch Solution 2000/3000/4000 报警主机的问题

我们发现某些报警主机上的配置与集成不兼容。
发生这种情况时，即使凭据正确，您在与报警主机通信时也会收到连接错误。
如果您在重启报警主机后仍然遇到连接错误，则说明您的配置存在问题。
解决此问题的最简单方法是按照下面概述的完整重置和恢复流程操作。

#### 重置配置并恢复集成

1. 更新固件（推荐）。
   1. 从 Bosch Security 网站下载并安装适用于控制面板和 IP 模块的最新固件。
2. 备份现有配置。
   1. 通过 A-Link Plus 连接到报警主机。
   2. 执行报警主机配置的上传。
   3. 将配置保存到您的计算机。
3. 将控制面板恢复出厂设置。
   1. 按下报警主机上的默认/重置按钮。
   2. 使用安装员码 1234。
   3. 设置：
      1. Location 0081 = 3（启用 IP 模块模式）
      2. Location 4456 = 4（启用 RSC+ 通信）
   4. 使用主码 `25806#` 设置日期和时间。
4. 首次 Home Assistant 测试。
   1. 重置报警主机后等待 2 到 5 分钟。
   2. 使用报警主机的 IP 地址在面板上设置集成。
   3. Home Assistant 应使用默认配置连接并显示报警主机状态。
5. 恢复您的原始配置。
   1. 使用 A-Link Plus 重新连接到报警主机。
   2. 修改防区、输出和用户码以匹配原始设置。
   3. 保存并将更新后的配置下载到报警主机。
   4. 等待 2 到 5 分钟。
6. 重新连接到 Home Assistant。
   1. 打开 Home Assistant。
   2. 集成现在应检测到更新后的配置。
   3. 所有相关实体（防区、分区、输出）应自动出现。

#### 重启报警主机的网络堆栈

我们发现 Solution 报警主机存在一个缺陷，可能会进入网络模块停止让我们使用 _Mode 2_ API 的状态。
如果您的配置信息正确，但仍然无法连接到报警主机，那么您很可能遇到了此缺陷。
可以通过重启网络模块来解决，具体步骤如下。

##### 重置网络模块 1

使用键盘，输入您的主码，然后依次按 `[9][4][1]` 和 `[#]` 键。

##### 重置网络模块 2

使用键盘，输入您的主码，然后依次按 `[9][4][2]` 和 `[#]` 键。

### Bosch B/G 系列（B3512/B4512/B5512/B8512/B9512）的问题

可以使用以下流程正确配置报警主机，使其与集成配合工作。

#### 报警主机配置流程

1. 更新固件（推荐）。
   1. 使用 RPS 将控制面板和 B426（如使用 IP 模块）更新到最新固件。
   2. 从 Bosch Security 网站下载固件。
2. 设置 IP 地址。
   1. 使用 RPS 或通过键盘配置报警主机的 IP 设置。
   2. 初始设置使用 DHCP（可选），或分配静态 IP。
3. 配置自动化设备。
   1. 在 RPS 中：
      1. 将 **Automation Device** 设置为 **Mode 2**（Bosch 标准协议）。
      2. 设置您的自动化密码（用于 Home Assistant 身份验证）。
4. 等待更改生效。
   1. 等待 2 到 5 分钟，让报警主机重启并应用设置。
5. 连接到 Home Assistant。
   1. 使用报警主机的 IP 地址设置集成。
   2. 在 Home Assistant 配置中输入自动化密码。
   3. Home Assistant 应连接并显示报警主机状态、防区和分区。

#### TLS 问题

这些报警主机的某些较旧固件使用 Home Assistant 不再信任的过期证书。如果您在连接时遇到问题并在日志中看到 TLS 错误，请更新报警主机上的固件。

## 已知限制

- 该集成不允许您配置报警主机；您可以通过报警主机的配置工具来进行配置。
- Solution / AMAX 系列报警主机的某些较旧固件版本一次仅支持单个连接。如果您在这些报警主机上同时使用云连接和该集成，报警主机的网络堆栈可能会锁死，集成将停止工作。

## 移除集成

此集成遵循标准的集成移除流程。无需额外步骤。

{% include integrations/remove_device_service.md %}
