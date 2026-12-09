## 通过命令行使用 Home Assistant

在 [SSH 应用](/home-assistant/common-tasks/os/#installing-and-using-the-ssh-app) 的命令行中，你可以使用 `ha` 命令来获取日志、查看已连接硬件的详细信息等。

### Home Assistant

```bash
ha core check
ha core info
ha core logs
ha core options
ha core rebuild
ha core restart
ha core restart --safe-mode
ha core start
ha core stats
ha core stop
ha core update
```

### Supervisor

```bash
ha supervisor info
ha supervisor logs
ha supervisor reload
ha supervisor update
```

### 主机

```bash
ha host reboot
ha host shutdown
```

### 硬件

```bash
ha hardware info
ha hardware audio
```

### 使用示例

要将 Home Assistant 更新到特定版本，请使用以下命令：

```bash
ha core update --version x.y.z
```

将 `x.y.z` 替换为你想要的版本，例如 `--version {{current_version}}`。

你可以输入 `ha help` 来更好地了解 CLI 的功能：

```txt
The Home Assistant CLI is a small and simple command line utility that allows
you to control and configure different aspects of Home Assistant

Usage:
  ha [command]

Available Commands:
  apps              Install, update, remove and configure Home Assistant apps
  audio             Audio device handling.
  authentication    Authentication for Home Assistant users.
  available-updates Provides information about current pending updates
  backups           Create, restore and remove backups
  banner            Prints the CLI Home Assistant banner along with some useful information
  cli               Get information, update or configure the Home Assistant cli backend
  completion        Generate the autocompletion script for the specified shell
  core              Provides control of the Home Assistant Core
  dns               Get information, update or configure the Home Assistant DNS server
  docker            Docker backend specific for info and OCI configuration
  hardware          Provides hardware information about your system
  help              Help about any command
  host              Control the host/system that Home Assistant is running on
  info              Provides a general Home Assistant information overview
  jobs              Get information and manage running jobs
  mounts            Get information, update or configure mounts in Supervisor
  multicast         Get information, update or configure the Home Assistant Multicast
  network           Network specific for updating, info and configuration imports
  observer          Get information, update or configure the Home Assistant observer
  os                Operating System specific for updating, info and configuration imports
  refresh-updates   Reload stores and version information
  resolution        Resolution center of Supervisor, show issues and suggest solutions
  security          Get information and manage security functionality
  store             Install and update Home Assistant apps and manage stores
  supervisor        Monitor, control and configure the Home Assistant Supervisor
  time              Get information or configure Home Assistant OS time settings

Flags:
      --api-token string   Home Assistant Supervisor API token
      --config string      Optional config file (default is $HOME/.homeassistant.yaml)
      --endpoint string    Endpoint for Home Assistant Supervisor (default is 'supervisor')
  -h, --help               help for ha
      --log-level string   Log level (defaults to WARN)
      --no-progress        Disable the progress spinner
      --raw-json           Output raw JSON from the API

Use "ha [command] --help" for more information about a command.
```

{% if page.installation == "os" %}

### 控制台访问

你也可以通过直接连接的键盘和显示器（即控制台）访问 {% term "Home Assistant Operating System" %}。

#### 从命令行清除数据盘

在 {% term "Home Assistant Operating System" %} 中，`ha os datadisk wipe` 命令会清除数据盘。该命令会删除所有用户数据以及 Home Assistant Core、Supervisor 和所有已安装的应用。

命令 `ha os datadisk wipe` 会将数据分区（无论是 eMMC 内部分区、SD 卡，还是外接的数据盘）标记为在下次重启时清除。该命令会自动重启系统。重启后，数据将被清除。随后系统继续启动，并重新安装所有 Home Assistant 组件的最新版本。

`ha os datadisk wipe` 命令只能在本地终端中运行。请连接显示器和键盘并使用终端。

某些系统配有可清除数据盘的重置按钮。能否使用该按钮取决于你的系统：

- 如果你的 Home Assistant Yellow 搭载 Raspberry Pi Compute Module 5，请使用上述命令行步骤。
- 如果你的 Home Assistant Yellow 搭载 Raspberry Pi Compute Module 4，则有一个用于清除数据盘的红色硬件按钮。请按照[重置 Home Assistant Yellow](https://support.nabucasa.com/hc/articles/25463622043165) 中的步骤操作。
- 如果你的 Home Assistant Green，则有一个用于清除数据盘的黑色硬件按钮。请按照[重置 Home Assistant Green](https://support.nabucasa.com/hc/en-us/articles/25161225495837) 中的步骤操作。

#### 从命令行列出所有用户

在 {% term "Home Assistant Operating System" %} 中，`ha auth list` 命令会列出你的 Home Assistant 中注册的所有用户。

`ha auth list` 命令只能在本地终端中运行。请连接显示器和键盘并使用终端。

{% endif %}
