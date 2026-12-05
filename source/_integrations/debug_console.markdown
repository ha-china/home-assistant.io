---
description: 在 Home Assistant 内运行 Python 代码，以开发和调试其运行中的内部机制。
ha_release: 2026.11
ha_domain: debug_console
---

**调试控制台**（Debug console）{% term integration %} 为 Home Assistant 添加了一个 Python 控制台，类似于网页浏览器开发者工具中的控制台。你可以在运行中的 Home Assistant 内执行 Python 代码，并完全访问其运行时的内部机制。

它用于开发以及调试 Home Assistant 及其集成中的问题。日常使用并不需要它。

{% warning %}
在启用调试控制台之前，请注意：

- 要求你在控制台中运行或粘贴代码的人，可能试图接管你的 Home Assistant 或窃取你的数据。
- 代码以与 Home Assistant 本身相同的权限运行。它可以读取和修改一切，包括你的配置、密码和令牌。
- 没有任何安全检查。代码可以更改或删除数据，阻塞的代码会冻结 Home Assistant，直到其运行结束。
- 在控制台中运行的所有内容都会写入 Home Assistant 日志。

切勿运行你自己都不理解的代码。
{% endwarning %}

## 前提条件

- 你需要一个管理员账户。调试控制台对其他用户不可用。

## 配置

要启用调试控制台，请将以下内容添加到你的 {% term "`configuration.yaml`" %} 文件中，然后重启 Home Assistant：

```yaml
# Example configuration.yaml entry
debug_console:
```

调试控制台只能通过这种方式启用，无法从 Home Assistant 用户界面启用。这样，在你的网页浏览器中运行的代码（例如自定义卡片）就无法替你启用它。

每位管理员首次打开控制台时也会看到一条警告。该警告说明了相关风险，只有在阅读几秒钟并确认你理解这些风险后，才能继续。在控制台中运行的所有内容都会连同运行者一起写入 Home Assistant 日志。

## 支持的功能

启用后，你可以在 **设置** > **工具** > **调试控制台** 下找到该控制台。

在提示符处输入 Python 代码，然后按 <kbd>Enter</kbd> 运行。`hass` 对象可用，你赋值或导入的任何内容也可用。

- 当你的代码尚未完成时，例如在 `for state in hass.states.async_all():` 之后，<kbd>Enter</kbd> 会开始新的一行。与 Python REPL 一样，空行会结束一个缩进块。
- <kbd>Shift</kbd>+<kbd>Enter</kbd> 总是开始新的一行，而 <kbd>Ctrl</kbd>+<kbd>Enter</kbd>（macOS 上为 <kbd>Cmd</kbd>+<kbd>Enter</kbd>）总是运行代码。
- 你可以直接使用 `await`，无需将代码包装在函数中。
- 最后一个表达式的值会显示在你的代码下方，之后可通过 `_` 访问。
- 对象、列表和字典可以展开以查看其内容。属性显示为 `(...)`，只有在你选中它们时才会运行，因为读取它们可能产生副作用。
- `print()` 的作用类似于网页浏览器中的 `console.log`：打印的对象也可以展开。
- 控制台会在你输入时自动补全名称、属性、导入和关键字参数。在函数调用内部，它会显示你所调用函数的签名。
- 使用方向键可以回溯你之前运行过的代码。
- 等待中的代码（如 `await event.wait()`）不会阻塞控制台。你可以在此期间运行更多代码，其结果会在完成后显示。当代码运行时，**停止** 可以停止它；在没有选中任何文本时，<kbd>Ctrl</kbd>+<kbd>C</kbd> 也可以停止它。
- 在你输入 `allow pasting` 并按 <kbd>Enter</kbd> 之前，粘贴功能被禁用，与网页浏览器的控制台一样。这可以防止有人试图诱骗你粘贴代码。

变量和导入按浏览器标签页保存，即使重新加载页面也会保留。跳转到其他页面再返回也会保留控制台显示的内容；重新加载页面则会以空控制台开始。会话在其浏览器标签页断开连接 30 分钟后会被移除，Home Assistant 重启时也会被移除。

## 示例

### 查看实体的状态

```python
hass.states.get("sun.sun")
```

### 调用一个动作并等待其完成

```python
await hass.services.async_call(
    "homeassistant", "check_config", blocking=True
)
```

## 已知限制

- 代码在 Home Assistant 的事件循环中运行。阻塞调用（如 `time.sleep()` 或缓慢的文件访问）会冻结 Home Assistant，直到其完成，并且 **停止** 无法停止它们。请改用带有异步函数的 `await`，或使用 `await hass.async_add_executor_job(...)` 运行阻塞工作。

## 禁用调试控制台

要禁用调试控制台，请从你的 {% term "`configuration.yaml`" %} 文件中移除 `debug_console:`，然后重启 Home Assistant。

禁用调试控制台并不会清除遗留在其他地方的内容：你之前运行的代码仍保留在你的网页浏览器中，你可以用方向键回溯查看；Home Assistant 日志也会保留已记录的内容。
