---
description: 支持Rehlko设备（前身为Oncue和Kohler Energy）
ha_release: 2025.5
ha_domain: rehlko
---

**Rehlko**（前身为Kohler Energy Management）{% term integration %}允许您通过Home Assistant监控[已启用的Kohler发电机](https://www.kohlerhomeenergy.rehlko.com/kohler-energy-management-app)的状态。此集成取代了旧版Oncue集成。

{% include integrations/config_flow.md %}

## 必需的手动输入

要配置Rehlko（Kohler Energy Management）账户，请输入以下信息：

{% configuration_basic %}

email:
  description: "用于登录Rehlko（Kohler Energy Management）应用程序的电子邮箱。"
password:
  description: "用于登录Rehlko（Kohler Energy Management）应用程序的密码。"

{% endconfiguration_basic %}

该集成使用您的发电机名称作为设备名称，并将其用于实体名称中。若要更改此名称，建议在配置集成之前先在Kohler应用程序中进行更改。

## 二进制传感器

此集成提供以下二进制传感器，帮助您跟踪发电机的关键状态：

- **Auto run（自动运行）**  
  让您了解停电时发电机是否会自动启动。

- **Connectivity（连接状态）**  
  显示您的发电机当前是否已连接到Rehlko云。

- **Oil pressure（机油压力）**  
  监控机油压力传感器。如果此传感器为*开启*状态，则表示机油压力存在问题。

- **Load shed（负载削减）**  
  监控受管负载的削减状态。如果此传感器为*开启*状态，则表示负载正在被削减。发电机最多可管理6个负载。[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。

## 传感器

此集成提供的传感器取决于您的发电机和转换开关上安装的具体仪表设备。传感器的可用性可能差异很大——即使是同一型号的设备之间也是如此。

### 状态传感器

状态传感器提供发电机整体状态的信息。

> **注意：** 此值列表并不完整。如果您观察到新的值，请通过提交issue进行报告。

#### 发电机状态

提供发电机的整体状态。

|  值                              | 描述                     |
|--------------------------------------|---------------------------------|
| `ReadyToRun` | 发电机已就绪，可在停电时运行。 |
| `Running` | 发电机正在运行。 |
| `RunningExercise` | 发电机当前正在运行其锻炼程序。 |
| `Shutdown` | 发电机因故障已停机，停电时**不会**运行。 |
| `SwitchStateOff` | 发电机已关闭，停电时**不会**运行。 |

#### 发动机状态

提供详细的发动机状态。

|  值                            | 描述                     |
|--------------------------------------|---------------------------------|
| `CrankOn` | 发电机当前正在启动并尝试启动。 |
| `Off` | 发电机已关闭，停电时**不会**运行。 |
| `Running` | 发电机正在运行。 |
| `Standby` | 发电机已就绪，可在停电时运行。 |
| `Stopping` | 发电机正在停止。 |
| `PerformingFullSpeedDiagnostics` | 发电机正在运行全速诊断。 |
| `PerformingUnloadedFullSpeedExercise` | 发电机正在运行无负载全速锻炼。 |
| `PerformingVariableSpeedExercise` | 发电机正在运行变速锻炼。 |

#### 电源来源

提供家庭电源来源的指示。

|  值                            | 描述                     |
|--------------------------------------|---------------------------------|
| `Generator` | 发电机正在为家庭供电。 |
| `Utility` | 公用电网正在为家庭供电。 |


## 已测试的发电机

以下是已测试的发电机型号：

- [38RCLB](https://resources.kohler.com/power/kohler/residential/pdf/tp6908.pdf)
- [26RCA](https://www.kohlerhomeenergy.rehlko.com/products/home+generators/26rca)
- [20RESA](https://resources.kohler.com/power/kohler/residential/pdf/tp6804.pdf)
- [20RCA](https://www.kohlerhomeenergy.rehlko.com/products/home+generators/20rca)
- [14RESA](https://www.kohler.com/content/dam/kohler-com-NA/Lifestyle/PDF/PDF-tp6803.pdf)
- [30RCL](https://www.kohlerhomeenergy.rehlko.com/products/home+generators/30rcla)

## 数据更新

该集成每10分钟{% term polling "polling 轮询" %}一次Rehlko云。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
