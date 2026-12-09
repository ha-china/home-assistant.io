---
title: "我们现在有 Apps 了"
description: "一个新的子系统，允许使用 Python 编写自动化"
date: 2016-08-16 06:00:00 -0400
date_formatted: "August 16, 2016"
author: Andrew Cockburn
categories: How-To
---

我一直在开发一个新的子系统，用于补充 Home Assistant 的自动化（Automation）和脚本（Scripting）组件。`AppDaemon` 是一个 Python 守护进程，它从 Home Assistant 接收事件，并将其提供给被称为"App"的 Python 代码片段。App 是一个 Python 类，可以由 `AppDaemon` 实例化多次，并为各种系统事件注册回调。它还能够检查和设置状态以及调用服务。该 API 提供了一个适合家庭自动化任务的丰富环境，同时还能充分利用 Python 的全部能力。

<!--more-->

## 自动化的另一种思路

如果你还没有读过 Paulus 那篇关于[完美家庭自动化](/home-assistant/blog/2016/01/19/perfect-home-automation/)的精彩博客文章，我建议你去看看。作为一个使用过多种家庭自动化系统（成败参半）的老兵，正是这篇文章最让我确信 Home Assistant 背后有着正确的理念，并且走在正确的道路上。文章中最重要的观点之一是：用手机控制灯光，十有八九比使用墙壁开关更麻烦——家庭自动化真正大显身手的地方，是当你开始消除使用手机或开关的需求时——也就是"家庭自动化"中的"自动化"。令人惊讶的是，市面上有相当多的系统忽略了这一关键点，自动化能力非常有限，这也是为什么像 Home Assistant 这样健壮且开放的系统，是在"物联网"这个庞大而混乱的生态系统中把一切整合起来的重要一环。

既然自动化如此重要，那么自动化应该让我们做什么呢？我本质上是个实用主义者，所以我用完成几个基础但具有代表性任务的难易程度来评判各个系统：

- 系统能否响应人的存在或离开？
- 我能否在日落时开灯，并允许一定的时间偏移？
- 无论我是在天亮还是天黑时到家，灯光能否自行判断应该开还是关？
- 随着我不断扩展系统，各个部分能否相互协作，使用和复用（可能很复杂的）逻辑，以确保一切顺畅运行？
- 它是否开放且可扩展？
- 它是否能在本地运行，而不依赖云端？

在我看来，Home Assistant 通过自动化、脚本、模板以及其 Restful API 的组合，很好地实现了上述大部分目标。

那么为什么还需要 `AppDaemon`？`AppDaemon` 并非要取代 Home Assistant 的自动化和脚本，而是对它们的补充。对于很多事情，自动化运行良好且可以非常简洁。然而，有一类更复杂的自动化，使用自动化会变得困难，这时 appdaemon 就派上用场了。它带来了许多优势：

- 新的范式——有些问题需要过程式和/或迭代的方法，`AppDaemon` 的 Apps 更适合这类问题。Home Assistant 脚本和模板的最新改进已经取得了巨大进步，但对于最复杂的场景，Apps 可以做到自动化无法做到的事情
- 易用性——`AppDaemon` 的 API 充满了辅助函数，让编程尽可能简单自然。这些函数及其操作尽可能符合"Python 风格"，有经验的 Python 程序员应该会感到得心应手。
- 复用——编写一次代码，就可以根据需要用不同的参数将其实例化为多个 App，例如，一个运动感应灯程序可以在家中 5 个不同的地方使用。代码保持不变，你只需在配置文件中动态添加它的新实例
- 动态性——`AppDaemon` 从设计之初就得益于其松耦合，让用户无需重启 Home Assistant 即可进行更改。而且还不止于此——用户可以修改代码，`AppDaemon` 会自动重新加载代码，找出哪些 Apps 正在使用它并重启它们以使用新代码，而无需重启 `AppDaemon` 本身。还可以更改单个或多个 App 的参数并让其被动态获取，最后一个技巧是，删除或添加 Apps 也会被动态感知。因此，测试周期变得更加高效。
- 复杂逻辑——Python 的 If/Else 结构对于任意复杂的嵌套逻辑来说更清晰、更易于编写
- 持久的变量和状态——变量可以在事件之间保留，用于跟踪诸如运动传感器被触发的次数，或者门打开至今的时间等信息
- Python 的全部能力——可以使用 Python 的任何库，创建自己的模块，共享变量，重构和复用代码，创建一个包揽一切的 App，或者为各个任务创建多个 App——没有任何限制！

事实上，`AppDaemon` 这样的组件能够如此紧密、完美地集成到 Home Assistant 中，在各方面表现得像系统的原生扩展而非二等公民，这本身就是对 Home Assistant 开放性的最好证明。Home Assistant 底层设计的优势之一在于，它对所控制、响应或报告状态的对象不作任何假设。这在一定程度上得益于 Python 作为 Home Assistant 编程环境的极大灵活性，而延续这一理念使我在 `AppDaemon` 中也采用了相同的哲学——以完全开放的方式响应基本事件和调用服务，所需代码少得惊人——之后的大部分工作都是添加额外的函数，让原本已经可能实现的事情变得更加容易。

## 工作原理

展示 `AppDaemon` 功能的最好方式是通过几个简单的例子。

### 日出/日落照明

让我们从一个简单的 App 开始：每天日落时开灯，每天日出时关灯。每个 App 首次启动时，其 `initialize()` 函数都会被调用，这让它有机会为 `AppDaemon` 的调度器在特定时间注册回调。在这个例子中，我们使用 `run_at_sunrise()` 和 `run_at_sunset()` 注册了 2 个独立的回调。参数 `0` 是相对于日出或日落的秒数偏移量，可以为负数或正数。对于复杂的时间间隔，使用 Python 的 `datetime.timedelta` 类进行计算会很方便。当日出或日落发生时，相应的回调函数 `sunrise_cb()` 或 `sunset_cb()` 会被调用，然后通过激活一个场景向 Home Assistant 发出调用，以打开或关闭门廊灯。变量 `args["on_scene"]` 和 `args["off_scene"]` 是从这个特定 App 的配置中传入的，同样的代码可以在 App 的另一个版本中复用，以激活完全不同的场景。

```python
import appapi

class OutsideLights(appapi.AppDaemon):

  def initialize(self):
    self.run_at_sunrise(self.sunrise_cb, 0)
    self.run_at_sunset(self.sunset_cb, 0)

  def sunrise_cb(self, args, kwargs):
    self.turn_on(self.args["off_scene"])

  def sunset_cb(self, args, kwargs):
    self.turn_on(self.args["on_scene"])
```

使用 Home Assistant 的自动化也可以相当容易地实现这一点，但我们才刚刚开始。

### 运动感应灯

我们的下一个例子是：当检测到运动且天黑时打开一盏灯，并在一段时间后将其关闭。这一次，`initialize()` 函数注册的是状态变化（运动传感器）的回调，而不是特定时间。我们通过在回调注册中添加一个额外参数 `new = "on"`，告诉 `AppDaemon` 我们只关心运动探测器开启时的状态变化。当检测到运动时，回调函数 `motion()` 被调用，我们使用一个内置的便捷函数 `sun_down()` 检查太阳是否已经落山。接下来，我们用 `turn_on()` 打开灯，然后使用 `run_in()` 设置一个定时器，在 60 秒后关灯，这是对调度器的另一次调用，用于在从现在起的设定时间后执行，结果是 `AppDaemon` 在 60 秒后调用 `light_off()`，使用 `turn_off()` 调用真正关掉灯。用代码来表示，这仍然相当简单：

```python
import appapi

class MotionLights(appapi.AppDaemon):

  def initialize(self):
    self.listen_state(self.motion, "binary_sensor.drive", new = "on")

  def motion(self, entity, attribute, old, new, kwargs):
    if self.sun_down():
      self.turn_on("light.drive")
      self.run_in(self.light_off, 60)

  def light_off(self, kwargs):
    self.turn_off("light.drive")
```

这在 Home Assistant 自动化中开始变得稍微复杂一些，需要一个自动化规则和两个独立的脚本。

现在让我们用一个略显刻意但能说明问题的例子来扩展它，展示一些在 `AppDaemon` 中很简单、但用自动化则非常困难甚至不可能实现的事情：通过让一盏灯闪烁 10 次，来提醒屋内的人屋外有动静。我们像之前一样响应运动：打开灯并设置一个定时器将其关闭，但除此之外，我们还设置了一个 1 秒的定时器来运行 `flash_warning()`，该函数被调用时会切换屋内灯的开关状态，并设置另一个定时器在一秒后再次调用自身。为了避免永远重复触发，它会记录自己被激活的次数，并在 10 次迭代后退出。

```python
import appapi

class FlashyMotionLights(appapi.AppDaemon):

  def initialize(self):
    self.listen_state(self.motion, "binary_sensor.drive", new = "on")

  def motion(self, entity, attribute, old, new, kwargs):
    if self.self.sun_down():
      self.turn_on("light.drive")
      self.run_in(self.light_off, 60)
      self.flashcount = 0
      self.run_in(self.flash_warning, 1)

  def light_off(self, kwargs):
    self.turn_off("light.drive")

  def flash_warning(self, kwargs):
    self.toggle("light.living_room")
    self.flashcount += 1
    if self.flashcount < 10:
      self.run_in(self.flash_warning, 1)
```

当然，如果我想让这个 App 或它的前一个版本可复用，我会为传感器、运动时激活的灯、警示灯，甚至闪烁次数和闪烁间隔提供参数。

此外，Apps 可以写入 `AppDaemon` 的日志文件，并且有一套约束系统，让你可以控制 Apps 和回调在何时、何种情况下处于活动状态，以保持逻辑的简洁。

过去几周，我把我所有（相当复杂的）自动化都迁移到了 `APPDaemon`，到目前为止它运行得非常可靠。

有些人看到这一切可能会说："这有什么用，这些我早就都能做到了。"这没问题，正如我所说，这是一种替代方案而非替代品，但我希望对一些用户来说，这会是一种更自然、更强大、更灵活的方式来构建可能非常复杂的自动化。

如果这引起了你的兴趣，欢迎试一试。你可以在[这里](https://github.com/acockburn/appdaemon)找到它，包括完整的安装说明、API 参考以及许多完整的示例。

祝自动化愉快！
