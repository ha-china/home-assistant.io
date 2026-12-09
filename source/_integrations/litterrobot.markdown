---
description: 介绍如何将 Whisker 系列支持 Wi-Fi 的自动清洁猫砂盆和宠物喂食器接入 Home Assistant。
ha_release: 2021.3
ha_domain: litterrobot
---

**Whisker** {% term integration %} 集成允许您监控和控制支持 Wi-Fi 的自动清洁猫砂盆和宠物喂食器。如果您设置了宠物档案，还可以追踪宠物的体重。

## 支持的设备

任何可以通过 Whisker 应用完成配网的 Wi-Fi 连接 Whisker 设备都应能与此集成配合使用。

## 前提条件

在使用此集成之前，您需要一个 Whisker 账户，并将支持 Wi-Fi 的 Litter-Robot 或 Feeder-Robot 关联到该账户。您可以通过 Whisker 应用完成此操作。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Username:
    description: "您的 Whisker 账户的电子邮箱地址。"
Password:
    description: "您的 Whisker 账户的密码。"
{% endconfiguration_basic %}

## 实体

### Litter-Robot

| 实体                          | 域              | 描述                                                                                                        |
| ----------------------------- | --------------- | ----------------------------------------------------------------------------------------------------------- |
| 猫砂盆                        | `vacuum`        | 表示 Litter-Robot 设备的主实体。                                                                            |
| 夜灯                          | `light`         | 控制夜灯的颜色、亮度以及开和关状态，仅适用于 Litter-Robot 5。                                               |
| 夜灯模式                      | `switch`        | 开启后，在较暗的环境中自动打开夜灯，仅适用于 Litter-Robot 3。                                               |
| 面板锁定                      | `switch`        | 开启后，禁用设备上的按钮，以防止更改设置。                                                                  |
| 睡眠模式（按天）              | `switch`        | 启用或禁用一周中每天的睡眠计划，仅适用于 Litter-Robot 5。                                                   |
| 最后在线时间                  | `sensor`        | 显示设备最后一次被检测到/报告更新的时间。                                                                   |
| 猫砂余量                      | `sensor`        | 显示猫砂余量，仅适用于 Litter-Robot 4 和 5。                                                                |
| 下次滤芯更换                  | `sensor`        | 显示下次滤芯更换日期，仅适用于 Litter-Robot 5。                                                             |
| 宠物体重                      | `sensor`        | 显示最近一次测量的宠物体重，仅适用于 Litter-Robot 4 和 5。                                                  |
| 已节省铲砂次数                | `sensor`        | 显示已节省的铲砂总次数，仅适用于 Litter-Robot 5。                                                           |
| 睡眠模式开始时间              | `sensor`        | 当睡眠模式启用时，显示当前或下一次睡眠模式的开始时间。                                                      |
| 睡眠模式结束时间              | `sensor`        | 当睡眠模式启用时，显示当前或上一次睡眠模式的结束时间。                                                      |
| 状态代码                      | `sensor`        | 显示状态代码（例如清洁循环进行中、就绪或集便盒已满）。                                                      |
| 总循环次数                    | `sensor`        | 显示总循环次数。                                                                                            |
| 集便盒                        | `sensor`        | 显示当前集便盒的填充程度。                                                                                  |
| 顶罩已移除                    | `binary_sensor` | 指示顶罩是否已移除，仅适用于 Litter-Robot 5。                                                               |
| 抽屉已移除                    | `binary_sensor` | 指示集便盒抽屉是否已移除，仅适用于 Litter-Robot 5。                                                         |
| 料斗已连接                    | `binary_sensor` | 指示是否连接了 LitterHopper，仅适用于 Litter-Robot 5。                                                      |
| 激光脏污                      | `binary_sensor` | 指示猫咪检测激光是否脏污，仅适用于 Litter-Robot 4 和 5。                                                    |
| 在线                          | `binary_sensor` | 指示设备是否已连接到 Whisker 云端，仅适用于 Litter-Robot 5。                                                |
| 电源状态                      | `binary_sensor` | 指示当前是否已接通电源。                                                                                    |
| 睡眠模式                      | `binary_sensor` | 指示睡眠模式是否已启用。                                                                                    |
| 睡眠中                        | `binary_sensor` | 指示睡眠模式当前是否处于激活状态。                                                                          |
| 清洁循环等待时间（分钟）      | `select`        | 查看并选择清洁循环等待时间。                                                                                |
| 球舱亮度                      | `select`        | 查看并选择球舱灯的亮度级别，仅适用于 Litter-Robot 4 和 5。                                                  |
| 球舱灯                        | `select`        | 查看并选择球舱灯设置，仅适用于 Litter-Robot 4 和 5。                                                        |
| 面板亮度                      | `select`        | 查看并选择面板亮度，仅适用于 Litter-Robot 4 和 5。                                                          |
| 睡眠模式开始（按天）          | `time`          | 设置一周中每天的睡眠模式开始时间，仅适用于 Litter-Robot 5。                                                 |
| 睡眠模式结束（按天）          | `time`          | 设置一周中每天的睡眠模式结束时间，仅适用于 Litter-Robot 5。                                                 |
| 更换滤芯                      | `button`        | 用于表示滤芯已更换并重置更换日期的按钮，仅适用于 Litter-Robot 5。                                           |
| 重置                          | `button`        | 用于重置机器人的按钮，可清除错误并可能执行循环，仅适用于 Litter-Robot 4 和 5。                              |
| 重置集便盒                    | `button`        | 用于将集便盒填充程度重置为 0% 的按钮，仅适用于 Litter-Robot 3 和 5。                                        |
| 固件                          | `update`        | 查看并更新到最新固件，仅适用于 Litter-Robot 4。                                                             |

{% note %}
按天的睡眠计划实体（**睡眠模式（按天）**、**睡眠模式开始（按天）** 和 **睡眠模式结束（按天）**）[默认处于禁用状态](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。请在实体设置中启用您想要控制的日期。
{% endnote %}

### Feeder-Robot

| 实体                 | 域       | 描述                                                                                       |
| -------------------- | -------- | ------------------------------------------------------------------------------------------ |
| 给予零食             | `button` | 用于投放一份零食的按钮。                                                                   |
| 餐食隔板尺寸         | `select` | 查看并选择餐食隔板尺寸。                                                                   |
| 今日已投放食物       | `sensor` | 显示喂食器投放的食物量（以杯为单位）。                                                     |
| 食物余量             | `sensor` | 显示料斗中剩余的大致食物量。                                                               |
| 上次喂食             | `sensor` | 显示上次投放餐食或零食的时间戳。                                                           |
| 下次喂食             | `sensor` | 显示下一个计划餐食的时间戳。                                                               |
| 重力模式             | `switch` | 开启后，设备将每 6 小时检查一次食物余量，以保持食碗满盈。                                   |
| 夜灯模式             | `switch` | 开启后，在较暗的环境中自动打开夜灯。                                                       |
| 面板锁定             | `switch` | 开启后，禁用设备上的按钮，以防止更改设置。                                                 |

### 宠物

| 实体          | 域       | 描述                                                                                               |
| ------------- | -------- | -------------------------------------------------------------------------------------------------- |
| 档案图片      | `image`  | 来自 Whisker 应用的宠物档案照片，以宠物命名。仅在宠物有照片时创建。                                |
| 今日访问次数  | `sensor` | 宠物当日访问 Litter-Robot 的次数。                                                                 |
| 体重          | `sensor` | 宠物的体重。                                                                                       |

{% include integrations/actions.md %}

## 数据更新

此集成订阅来自 Feeder-Robot 和 Litter-Robot 设备的更新，以便在新数据可用时立即接收。

此外，此集成每 5 分钟{% term polling "polling 轮询" %}一次以获取更新的设备和宠物数据。

## 示例

### 当 Litter-Robot 执行循环时清洁区域

{% blueprint_example blueprint="litterrobot/clean_area_on_cycle.yaml" %}

## 已知限制

此集成目前不支持以下功能：

- 访问 Litter-Robot 5 Pro 型号上的摄像头。
- 在 Litter-Robot 4 及更新型号上配置睡眠计划。
- 某些设备设置，包括重命名设备、滤芯更换重置和循环计数重置。
- 重新分配宠物访问记录。

## 故障排除

### 设备变为不可用或无响应

当设备无法连接到 Whisker 云服务时，会显示为不可用。请先检查您的互联网连接，然后打开 Whisker 应用，看看是否仍能从那里控制设备。如果应用也无法连接，则 Whisker 服务可能已宕机，或者您的设备可能已离线。

## 移除集成

此集成遵循标准的集成移除流程，无需执行任何额外步骤。

{% include integrations/remove_device_service.md %}
