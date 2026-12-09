---
description: LG ThinQ 集成的设置。
ha_release: '2024.11'
ha_domain: lg_thinq
---

**LG ThinQ** {% term integration %} 允许您将 LG ThinQ 设备连接到 Home Assistant。此集成的功能包括：

- 通过 LG ThinQ Connect API 将 LG 家电作为 Home Assistant 实体进行控制。

## 前提条件

- 此功能通过 LG ThinQ 云端工作。因此，需要互联网连接。
- 用于使用 LG ThinQ Connect API 的[个人访问令牌](https://connect-pat.lgthinq.com)。

### 个人访问令牌（PAT）

1. 访问**[个人访问令牌](https://connect-pat.lgthinq.com)**页面（需要 LG ThinQ 账户）。
2. 选择 **ADD NEW TOKEN**。
3. 输入新的令牌名称，并选择以下授权范围：
    - **查看所有设备的权限**
    - **查看所有设备状态的权限**
    - **所有设备控制权限**
    - **所有设备事件订阅权限**
    - **所有设备推送通知权限**
    - **查询设备能耗的权限**
4. 选择 **CREATE TOKEN**。
5. 完成所有步骤后，您将看到已生成一个 **PAT**。

{% include integrations/config_flow.md %}

1. 输入使用 LG ThinQ Connect API 所需的信息：
   - 通过 PAT 签发流程获得的**令牌值**。（必填）
   - 条目名称。
2. 选择区域（国家）。

## 支持的设备

### 家电

支持以下 LG 家电：

- 空调
- 空气净化器
- 空气净化器风扇
- 吊扇
- 灶具
- 除湿机
- 洗碗机
- 干衣机
- 家用酿酒设备
- 抽油烟机
- 加湿器
- 泡菜冰箱
- 微波炉
- 烤箱
- 植物培养机
- 冰箱
- 扫地机器人
- 手持吸尘器
- 衣物护理机（Styler）
- 系统锅炉
- 洗烘一体机（Washcombo Main）
- 迷你洗烘一体机（Washcombo Mini）
- 洗衣机
- 洗护塔（Washtower）
- 洗护塔干衣机
- 洗护塔洗衣机
- 热水器
- 净水器
- 酒柜
- 新风机

## 数据更新

- 状态：当设备状态发生变化时会发送事件。
- 状态（旧款旧型号）：由于无法实时聚合设备状态变化，每 5 分钟发送一次事件。
- 能耗：截至昨日的聚合用量数据每天早上更新。

## 能耗

支持单个设备的历史能耗传感器
- 上月能耗（Wh）：上月的能源使用量。
- 本月能耗（Wh）：本月的能源使用量。
- 昨日能耗（Wh）：昨日的能源使用量。
  
## 平台

LG ThinQ 将设备表示为一组属性。这些属性会映射到 Home Assistant 中的实体。

LG ThinQ 集成提供的所有实体平台列表：

- [二进制传感器](#binary-sensor)
- [按钮](#button)
- [气候](#climate)
- [事件](#event)
- [风扇](#fan)
- [加湿器](#humidifier)
- [数字](#number)
- [选择](#select)
- [传感器](#sensor)
- [开关](#switch)
- [吸尘器](#vacuum)
- [热水器](#water-heater)

### 二进制传感器

只有两种可切换状态的只读属性表示为二进制传感器平台。

| 设备 | 属性 |
| ------ | -------- |
| 灶具 | 远程启动 |
| 洗碗机 | 提示音<br>清洁指示灯<br>门<br>机器清洁提醒<br>远程启动<br>需要补充漂洗剂 | 
| 抽油烟机 | 电源 |
| 烤箱 | 远程启动 |
| 冰箱 | 门<br>节能环保<br>省电模式<br>安息日模式 |
| 泡菜冰箱 | 新风过滤器 |
| 干衣机<br>衣物护理机（Styler）<br>洗衣机<br>洗烘一体机（Washcombo Main）<br>迷你洗烘一体机（Washcombo Mini）<br>洗护塔（Washtower）<br>洗护塔干衣机<br>洗护塔洗衣机 | 远程启动 |
| 热水器 | 电源 |
| 酒柜 | 安息日模式 |

### 按钮

触发动作的可写属性（如启动或暂停程序）表示为按钮平台。

| 设备 | 属性 | 动作 |
| ------ |-------- | ------ |
| 洗碗机 | 运行 | 启动 / 暂停 |
| 干衣机<br>衣物护理机（Styler）<br>洗衣机<br>洗烘一体机（Washcombo Main）<br>迷你洗烘一体机（Washcombo Mini）<br>洗护塔（Washtower）<br>洗护塔干衣机<br>洗护塔洗衣机 | 运行 | 启动 / 暂停 |

### 气候

用于控制家电温度和风力的属性表示为气候平台。

| 设备 | 属性 |
| ------ | -------- |
| 空调 | 当前温度<br>风扇模式<br>摆风模式<br>水平摆风模式<br>HVAC 模式<br>预设模式<br>温度<br>制冷温度<br>制热温度<br>单位 |
| 系统锅炉 | 当前温度<br>HVAC 模式<br>温度<br>制冷温度<br>制热温度<br>单位 |

### 事件

从服务器推送的通知消息表示为事件平台。**通知代码**显示了完整的支持范围，您可以在**设置** > **工具**中查看您的设备支持的范围。

| 设备 | 属性 | 通知代码 |
| ------ | -------- | ---------- |
| 空调 | 通知 | water_is_full |
| 空气净化器 | 通知 | lack_of_water, time_to_clean_filter, pollution_is_high, time_to_change_filter |
| 空气净化器风扇 | 通知 | time_to_change_filter |
| 除湿机 | 通知 | water_is_full |
| 洗碗机 | 错误<br>通知 | cleaning_is_complete, error_during_cleaning, water_leak_has_occurred, rinse_is_not_enough, salt_refill_is_needed |
| 加湿器 | 通知 | time_to_change_filter, lack_of_water |
| 泡菜冰箱 | 通知 | door_is_open |
| 微波炉 | 通知 | none |
| 烤箱 | 通知 | preheating_is_complete, cooking_is_complete, time_to_clean, error_has_occurred |
| 冰箱 | 通知 | time_to_change_filter, time_to_change_water_filter, frozen_is_complete, door_is_open |
| 扫地机器人 | 错误<br>通知 | - |
| 手持吸尘器 | 通知 | charging_is_complete, time_to_clean_filter |
| 洗衣机<br>干衣机<br>洗烘一体机（Washcombo Main）<br>迷你洗烘一体机（Washcombo Mini）<br>洗护塔（Washtower）<br>洗护塔干衣机<br>洗护塔洗衣机 | 错误<br>通知 | washing_is_complete, error_during_washing, drying_is_complete, drying_failed |
| 衣物护理机（Styler） | 错误<br>通知 | styling_is_complete, error_has_occurred |
| 酒柜 | 通知 | door_is_open |

### 风扇

用于控制家电风力的属性表示为风扇平台。

| 设备 | 属性 |
| ------ | -------- |
| 吊扇 | 电源<br>风速 |

### 加湿器

用于控制家电目标湿度的属性表示为加湿器平台。

| 设备 | 属性 |
| ------ | -------- |
| 除湿机 | 电源<br>模式<br>目标湿度 |
| 加湿器 | 电源<br>模式<br>目标湿度 |

### 数字

具有数值的读写属性表示为数字平台。

| 设备 | 属性 |
| ------ | -------- |
| 空调 | 定时关闭<br>定时开启<br>睡眠定时器 |
| 空气净化器风扇 | 睡眠定时器<br>风温 |
| 抽油烟机 | 风扇<br>灯光 |
| 加湿器 | 睡眠定时器<br>目标湿度 |
| 微波炉 | 风扇<br>灯光 |
| 烤箱 | 温度 |
| 冰箱 | 温度 |
| 干衣机<br>衣物护理机（Styler）<br>洗衣机<br>洗烘一体机（Washcombo Main）<br>迷你洗烘一体机（Washcombo Mini）<br>洗护塔（Washtower）<br>洗护塔干衣机<br>洗护塔洗衣机 | 延迟启动/结束 |
| 热水器 | 温度 |
| 酒柜 | 灯光<br>温度 |
| 新风机 | 睡眠定时器 |

### 选择

具有可选值列表的可写属性表示为选择平台。

| 设备 | 属性 |
| ------ |-------- |
| 空调 | 空气净化<br>空气质量传感器 |
| 空气净化器 | 运行模式<br>风速 |
| 空气净化器风扇 | 显示亮度<br>运行模式<br>旋转<br>风速 |
| 除湿机 | 风速<br>运行 |
| 洗碗机 | 运行 |
| 加湿器 | 显示亮度<br>干燥模式<br>运行模式<br>风速 |
| 烤箱 | 烹饪模式<br>运行 |
| 冰箱 | 新风过滤器 |
| 干衣机<br>衣物护理机（Styler）<br>洗衣机<br>洗烘一体机（Washcombo Main）<br>迷你洗烘一体机（Washcombo Mini）<br>洗护塔（Washtower）<br>洗护塔干衣机<br>洗护塔洗衣机 | 运行 |
| 热水器 | 运行模式 |
| 酒柜 | 灯光<br>运行模式 |
| 新风机 | 风速<br>运行模式 |

### 开关

只有两种可切换状态的读写属性表示为开关平台。

| 设备 | 属性 |
| ------ | -------- |
| 空调 | 电源<br>照明<br>节能<br>空气净化 |
| 空气净化器 | 电源 |
| 空气净化器风扇 | 加热<br>电源<br>UVnano |
| 除湿机 | 电源 |
| 洗碗机 | 电源 |
| 干衣机<br>衣物护理机（Styler）<br>洗衣机<br>洗烘一体机（Washcombo Main）<br>迷你洗烘一体机（Washcombo Mini）<br>洗护塔（Washtower）<br>洗护塔干衣机<br>洗护塔洗衣机 | 电源 |
| 加湿器 | 自动模式<br>加热<br>氛围灯<br>电源<br>睡眠模式 |
| 冰箱 | 急速模式<br>急速冷却<br>速冻 |
| 系统锅炉 | 电源<br>热水 |
| 酒柜 | 通风 |
| 新风机 | 电源 |

### 吸尘器

用于控制家电清洁操作的属性表示为吸尘器平台。

| 设备 | 属性 |
| ------ | -------- |
| 扫地机器人 | 电池<br>当前状态<br>运行 |

### 热水器

用于控制运行模式和温度的属性表示为 water_heater 平台。

| 设备 | 属性 |
| ------ | -------- |
| 热水器 | 模式<br>当前温度<br>温度 |

### 传感器

具有状态的只读属性表示为传感器平台。

| 设备 | 属性 |
| ------ | -------- |
| 空调 | 滤网剩余寿命<br>湿度<br>异味<br>综合空气质量<br>PM1<br>PM10<br>PM2.5<br>定时关闭<br>定时开启<br>睡眠定时器 |
| 空气净化器 | 湿度<br>异味<br>运行模式<br>综合空气质量<br>个人模式<br>PM1<br>PM10<br>PM2.5<br>滤网剩余寿命<br>定时关闭<br>定时开启 |
| 空气净化器风扇 | 湿度<br>异味<br>综合空气质量<br>PM1<br>PM10<br>PM2.5<br>睡眠定时器<br>温度<br>定时关闭<br>定时开启 |
| 灶具 | 当前状态<br>功率档位<br>剩余时间 |
| 除湿机 | 湿度<br>运行模式 |
| 洗碗机 | 当前程序<br>当前状态<br>漂洗剂存量<br>软水档位<br>延迟启动<br>剩余时间<br>总时间 |
| 家用酿酒设备 | 酿造时长<br>酿造周期<br>当前状态<br>第一种风味<br>第二种风味<br>自酿配方<br>第一种啤酒花<br>第二种啤酒花<br>配方进度<br>麦芽汁<br>酵母 |
| 加湿器 | 湿度<br>综合空气质量<br>PM1<br>PM10<br>PM2.5<br>定时关闭<br>定时开启<br>睡眠定时器<br>温度 |
| 泡菜冰箱 | 新风过滤器<br>温度 |
| 微波炉 | 当前状态 |
| 烤箱 | 当前状态<br>温度 |
| 植物培养机 | 当前状态<br>日间生长温度<br>照明时长<br>照明强度<br>开灯时间<br>模式<br>夜间生长温度<br>温度<br>风速 |
| 冰箱 | 新风过滤器<br>已使用的滤水器 |
| 扫地机器人 | 当前状态<br>运行模式<br>运行时间 |
| 手持吸尘器 | 电池<br>当前状态<br>运行模式 |
| 系统锅炉 | 室内温度<br>进水温度<br>出水温度 |
| 净水器 | 高温杀菌<br>类型<br>UVnano |
| 干衣机<br>衣物护理机（Styler）<br>洗衣机<br>洗烘一体机（Washcombo Main）<br>迷你洗烘一体机（Washcombo Mini）<br>洗护塔（Washtower）<br>洗护塔干衣机<br>洗护塔洗衣机 | 当前状态<br>延迟启动/结束<br>剩余时间<br>总时间<br>程序 |
| 新风机 | 二氧化碳<br>PM1<br>PM10<br>PM2.5<br>睡眠定时器<br>温度<br>定时关闭<br>定时开启 |

## 自动化示例

### 通知、错误事件

> - 指南：[基于事件进行自动化](/home-assistant/integrations/event/#automating-on-a-button-press)
> - 重要：指南中的第 3、4 步
> - 您可以在第 4 步中选择要作为触发器的状态变化

```yaml
alias: lack of water example
description: Toggle switch when air purifier's lack_of_water
triggers:
  - trigger: state
    entity_id:
      - event.purifier_notification
actions:
  - condition: state
    entity_id: event.purifier_notification
    attribute: event_type
    state: lack_of_water
  - type: toggle
    device_id: xxxxxxxx
    entity_id: xxxxxxxx
    domain: switch
```

## 故障排除

### 设置

#### 已中止：令牌无效

当个人访问令牌（PAT）无效或输入错误时，会出现此错误。请访问[个人访问令牌页面](https://connect-pat.lgthinq.com)检查您的令牌是否有效。

#### 已中止：不支持该国家/地区

请在**选择区域 / 国家**部分检查您的 PAT 的有效国家/地区。

#### 错误：API 调用次数已超出限制

当使用 PAT 进行的 API 调用次数异常增多时，会出现此错误。
一段时间后，LG ThinQ 集成将恢复正常工作。

## 调试 / 问题报告
LG ThinQ 集成可以通过启用日志配置来显示更多信息。
1. [启用调试日志](/home-assistant/docs/configuration/troubleshooting/#enabling-debug-logging)。
   - 如果将**启用**更改为**禁用**，日志将保存到下载文件夹中。
2. 报告问题时：
   - 提供设备配置的截图（包括设备名称、类型和实体）。
   - 附上调试日志。
   - 描述预期行为以及无法正常工作的部分。
