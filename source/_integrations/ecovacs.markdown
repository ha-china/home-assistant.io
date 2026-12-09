---
description: 有关如何在 Home Assistant 中集成 Ecovacs 扫地机器人和割草机的说明。
ha_release: 0.77
ha_domain: ecovacs
---

**Ecovacs** {% term integration %} 集成 [Ecovacs](https://www.ecovacs.com) 扫地机器人和割草机。

本集成适用于 Ecovacs 的 "Deebot" 系列扫地机器人和 "GOAT" 系列机器人割草机。

请注意，Ecovacs 还有其他类型的清洁机器人，本集成不支持这些设备。

## 前提条件

你需要 Ecovacs 账户信息（用户名和密码）来发现和控制你账户中的扫地机器人和割草机。你的用户名与你的电子邮件地址相同。

补充说明：密码编码存在一些问题。在密码中使用某些特殊字符（例如 `-` 和 `?`）可能无法正常工作。

{% include integrations/config_flow.md %}

在设置过程中，你可以选择使用自托管实例而非云服务器。自托管有一些要求和限制。详见[自托管配置](#self-hosted-configuration)。

## 提供的实体

Ecovacs 集成为连接到你的 Ecovacs 账户的每个设备提供一个扫地机器人 {% term entity %}。

通过该扫地机器人实体，你可以监控和控制你的 Ecovacs Deebot 扫地机器人。

此外，**取决于你的型号**，本集成提供以下实体：

- **二元传感器**：
  - `Mop attached`：如果安装了拖布则为开。注意：如果你在 Home Assistant 中没有看到 `Mop attached` 的状态变化，你可能需要唤醒机器人以推送状态变化。某些型号仅在扫地机器人的整体状态发生变化时才报告实体状态变化。例如，当整体状态从 `docked` 变为 `cleaning` 时。
- **按钮**：
  - `Reset lifespan`：对于每个受支持的部件，将创建一个用于重置寿命的按钮实体。所有均[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。
  - `Relocate`：用于触发手动重定位的按钮实体。
  - `Station actions`：对于每个受支持的基站动作，将创建一个按钮实体：`Clean base`、`Dry mop`、`Empty dustbin` 和 `Wash mop`。
- **事件**：
  - `Last job`：以 event_type 的形式提供停止原因
- **图像**：
  - `Map`：SVG 格式的平面图/地图图像。
- **数字**：
  - `Clean count`：设置清扫该区域的次数。默认禁用。
  - `Cut direction`：设置割草机的切割方向（0 到 180 度）。默认禁用。
  - `Mop wash interval`：设置清扫多少分钟后基站清洗拖布。默认禁用。
  - `Volume`：设置音量。默认禁用。
  - `Water flow level`：设置使用拖布清扫时的精确水流量等级。
- **选择**：
  - `Active map`：选择活动地图。当地图没有名称时将显示其 ID。
  - `Auto-empty frequency`：设置基站清空机器人尘盒的频率。
  - `Efficiency mode`：在 `Standard` 和 `Energy efficient` 清扫模式之间选择。默认禁用。
  - `Water flow level`：从使用拖布清扫时的预定义水流量等级中选择。
  - `Work mode`：指定机器人的清扫模式。默认禁用。
- **传感器**：
  - `Error`：错误代码及错误说明。`0` 表示无错误。默认禁用。
  - `Lifespan`：对于每个受支持的部件，将创建一个显示剩余寿命的实体。
  - `Network`：将创建以下与网络相关的实体。所有均默认禁用。
    - `IP address`
    - `Wi-Fi RSSI`
    - `Wi-Fi SSID`
  - `Cleaning cycle`：
    - `Area cleaned`（割草机为 `Area mowed`）：上一次循环的面积
    - `Cleaning duration`（割草机为 `Mowing duration`）：上一次循环的时长
  - `Station state`：基站状态枚举传感器。查看选项以了解所有可能的状态
  - `Total statistics`：在每次清扫循环后更新：
    - `Total area cleaned`（割草机为 `Total area mowed`）：总清扫面积
    - `Total cleanings`（割草机为 `Total mowings`）：清扫次数
    - `Total cleaning duration`（割草机为 `Total mowing duration`）：总清扫时长
- **开关**：
  - `Advanced mode`：启用高级模式。默认禁用。
  - `Auto-empty`：使基站能够自动清空机器人的尘盒。通过 `Auto-empty frequency` 选择设置频率。
  - `Border spin`：启用边角旋转，即机器人在拖地时会倾斜以触及角落。出现在没有可伸缩拖布的机器人上。默认禁用。
  - `Border switch`：启用边角开关。默认禁用。
  - `Carpet auto-boost suction`：如果检测到地毯，则启用最大吸力。默认禁用。
  - `Child lock`：启用童锁。默认禁用。
  - `Clean preference`：使用你在 Ecovacs 应用中为每个房间自定义的清扫设置。默认禁用。
  - `Move up warning`：启用设备移动警告。默认禁用。
  - `Cross map border warning`：启用跨越地图边界的警告。默认禁用。
  - `Continuous cleaning`：启用连续清扫，即如果机器人需要中途充电，则会继续清扫任务。默认禁用。
  - `Safe protect`：启用 "Safe protect" 功能。默认禁用。
  - `True detect`：启用 "True detect" 功能。默认禁用。

## 割草机

`ecovacs` 割草机平台允许你启动、暂停和停止 Ecovacs GOAT 割草机的割草工作，并让它返回基站。

## 扫地机器人

`ecovacs` 扫地机器人平台允许你监控和控制你的 Ecovacs Deebot 扫地机器人。

### 集成寿命

你的 Deebot 扫地机器人上各部件剩余寿命将作为属性报告在扫地机器人实体上。该值将是表示剩余寿命百分比的整数。

以下是使用[模板传感器](/home-assistant/integrations/template)将滤网寿命提取到其独立传感器的示例：

```yaml
# Example configuration.yaml entry
template:
  - sensor:
    - name: "Vacuum Filter Remaining Lifespan"
      unit_of_measurement: "%"
      state: "{{ state_attr('vacuum.my_vacuum_id', 'component_filter') }}"
```

或者，如果你想要一个简单的二元传感器，在滤网需要更换时（5% 或更低）变为 `On`：

```yaml
# Example configuration.yaml entry
template:
  - binary_sensor:
    - name: "Vacuum Filter"
      device_class: problem
      state: "{{ state_attr('vacuum.my_vacuum_id', 'component_filter') <= 5 }}"
```

### 处理错误

扫地机器人实体有一个 `error` 属性，其中包含来自扫地机器人的_最近_错误消息。由于没有所有错误消息的完整列表，你可能需要进行一些尝试以确定你的扫地机器人能够发送哪些错误消息。

如果扫地机器人触发了 "no error" 事件，`error` 属性将变回 `None`。但请注意，这并非对所有类型的错误都会发生。

或者，你可以使用 `ecovacs_error` 事件来监视错误。该事件将包含如下所示的数据负载：

```json
{
  "entity_id": "vacuum.deebot_m80",
  "error": "an_error_name"
}
```

最后，如果扫地机器人变为不可用（通常是由于闲置且离开充电座时间足够长以至完全断电），扫地机器人的 `status` 属性将变为 `offline`，直到其重新开启。

{% include integrations/actions.md %}

## 自托管配置

根据你自托管实例的设置，你可以使用以下设置连接到服务器：

- `Username`：输入你实例中配置的电子邮件地址。如果已禁用身份验证，你可以输入任意有效的电子邮件地址。
- `Password`：输入你实例中配置的密码。如果已禁用身份验证，你可以输入任意字符串（字符序列）。
- `REST URL`：http://`SELF_HOSTED_INSTANCE`:8007
- `MQTT URL`：mqtts://`SELF_HOSTED_INSTANCE`:8883
- `Verify MQTT SSL certificate`：disabled

将 `SELF_HOSTED_INSTANCE` 替换为你实例的 IP 地址或主机名。

上述配置基于 [Bumper 的文档](https://bumper.readthedocs.io)中的信息。

## 故障排除

无论如何，在报告问题时，请启用[调试日志](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)，重启集成，并在问题再次出现时立即再次停止调试日志（_调试日志文件的下载将自动开始_）。此外，_如果仍然可行_，请同时下载[诊断](/home-assistant/integrations/diagnostics)数据。如果你已收集调试日志和诊断数据，请在问题报告中一并提供。

### 你的设备不受支持？

由于 Ecovacs 未提供有关其 API 的公开文档，设备支持基于对设备通信的逆向工程。这种逆向工程只能由拥有此类设备且具备逆向工程知识的人员完成。因此，设备支持很大程度上依赖于社区的贡献。
如果你的设备不受支持，请寻求帮助，或直接向 [`deebot_client`](https://github.com/DeebotUniverse/client.py) 库贡献对你自己设备的支持。

## 移除集成

本集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
