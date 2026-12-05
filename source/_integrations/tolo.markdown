---
description: 使用 Home Assistant 控制您的 TOLO 桑拿房和蒸汽浴室。
ha_release: '2021.12'
ha_domain: tolo
---

**TOLO Sauna** {% term integration %} 集成允许您通过 Home Assistant 控制 [Steamtec TOLO](https://www.tolosauna.com/) 设备。


## 前提条件

要通过 Home Assistant 连接到您的 TOLO 系统，您需要拥有 TOLO App Control Box，这也是使用手机控制 TOLO 系统所必需的。
请将 TOLO App Control Box 连接到您的网络。
若要自动检测，您的 Home Assistant 实例需要与 TOLO App Control Box 处于同一网络广播域中（对于普通家庭网络通常都是如此）。
不过，您也可以手动定义 Home Assistant TOLO 集成应连接的 IP 地址。
请使用您的路由器查找 TOLO App Control Box 的 IP 地址。


## 功能

**总体说明：**
TOLO 系统可以配备许多可选配件，例如[灯](#light-control)、[风扇](#fan-control)、[香薰油注入器](#aroma-therapy)、[盐雾雾化器](#salt-bath)和[除垢泵](#sweeping-and-descaling)。
TOLO 系统不会反馈连接了哪些可选配件。因此，TOLO 集成始终会提供所有可能的实体（entity），即使由于缺少可选配件而导致某些功能不可用。


### 桑拿运行模式

TOLO 集成提供了一个气候（climate）实体，用于控制 TOLO 系统的总体运行模式。
该模式可以是 *Off*（关闭）、*Heat*（加热）或 *Dry*（干燥）。

  - *Off*：能源被切断，水锅炉为空（或即将排空，参见[清扫与除垢](#sweeping-and-descaling)）。
  - *Heat*：这是享受桑拿或蒸汽浴的正常运行模式。
    如果 *Power timer* 设置为大于零的值，TOLO 系统将在 *Power timer* 设置中配置的分钟数后自动关闭。
    如果 *Power timer* 设置为零，TOLO 系统将无限期运行，直到手动关闭。
  - *Dry*：在此模式下，除风扇外所有设备均关闭。
    此模式可在关闭 TOLO 系统时使用，以降低房间湿度。
    在 *Fan timer*（参见[风扇控制](#fan-control)）中配置的时间过后，风扇和 TOLO 系统将自动转为 *Off*。


### 温度与湿度

TOLO 系统允许设置 35°C 至 60°C 之间的目标温度。
TOLO 系统将持续加热并产生蒸汽，直到室温传感器达到配置的目标温度。

目标湿度可设置在 60% 至 99% 之间。
一旦达到配置的湿度，蒸汽发生器将停止产生蒸汽。
如果之后湿度低于 6%（该值由 TOLO 系统硬编码，无法通过 TOLO 集成更改），TOLO 系统将再次开始产生蒸汽。
仅当 TOLO 系统配备湿度传感器（不属于默认配置）时，此设置才会生效。
如果没有湿度传感器，蒸汽的产生将仅取决于温度。


### 灯光控制

TOLO 系统允许您连接 RGB LED，并可通过 TOLO 集成进行控制。
TOLO 系统提供两种 LED 工作模式：*manual*（手动）和 *automatic*（自动）。

  - *Manual*：开启后，RGB LED 将保持同一颜色，直到通过按下 *Next color* 按钮手动更改。
  - *Automatic*：开启后，RGB LED 将缓慢地从一种颜色渐变到另一种颜色。


### 风扇控制

TOLO 系统允许您连接一个风扇，用于在蒸汽产生关闭后降低湿度。
一旦激活，风扇将在 1 到 60 分钟之间自动关闭，具体取决于 *Fan timer* 设置。


### 香薰疗法

TOLO 系统允许您连接一个香薰油注入器，其插槽可容纳一种或两种香薰香料。
启用后，香薰泵将每 5 分钟工作一次，每次 5 秒。
遗憾的是，TOLO 系统不允许更改这些间隔。
如需更短的泵激活间隔，TOLO 手册建议手动禁用并重新启用 *Aroma therapy*。


### 盐浴

TOLO 系统允许您连接一个盐雾雾化器，用于向桑拿房或蒸汽浴室中喷入盐雾，以进行盐浴。
使用 *Salt bath timer*，可以将盐浴功能配置为无限期运行（将 *Salt bath timer* 设置为 0）或在 1 到 60 分钟之间的预定义时间内运行。


### 清扫与除垢

TOLO 系统内置了清扫和除垢功能。
TOLO 集成目前不支持此功能，将在即将发布的版本中添加。


### 诊断信息

除上述控制功能外，TOLO 集成还提供以下诊断信息：
  - *Power timer*：
    TOLO 系统开启后将继续产生蒸汽的剩余时间。
  - *Fan timer*：
    风扇开启后将继续运行的剩余时间。
  - *Salt bath timer*：
    盐浴开启后将继续保持激活的剩余时间。
  - *Tank temperature*：
    水箱中水的当前温度。
    在 *Heat* 模式下应接近 100°C。
  - *Water level*：
    水箱中的当前水位。
    关闭时应为 0%，在 *Heat* 模式下应为 100%。
  - *Water in/out valves*：
    指示 TOLO 系统当前是否正在进水或排水。
    启动时，*Water in valve* 应为打开状态，而 *Water out valve* 应为关闭状态。
    在 *Heat* 运行期间，两个阀门通常都应处于关闭状态，只有在需要补充已消耗的水时才会短暂打开。
    关闭时，*Water out valve* 应保持打开状态。


{% include integrations/config_flow.md %}
