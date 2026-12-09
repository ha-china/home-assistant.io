---
description: 配置 Home Assistant 数据记录器（recorder）的说明。
ha_release: pre 0.7
ha_domain: recorder
related:
  - docs: /integrations/sql/
    title: SQL 集成
---

**Recorder**（记录器）{% term integration %} 将 Home Assistant 实体的历史记录存储在数据库中。每当一个{% term entity %}改变状态时，例如灯被打开、传感器报告新的温度、或门被打开，记录器都会将该变化写入数据库。它还可以存储系统中发生的事件，从而可以回顾过去，查看家中发生了什么。

Home Assistant 的许多功能都依赖于这些存储的数据。[**History**（历史）](/home-assistant/integrations/history/)和[**Activity**（活动）](/home-assistant/integrations/logbook/)面板、仪表盘卡片上显示的图表，以及[长期统计](/home-assistant/docs/configuration/long-term-statistics/)都从记录器维护的数据库中读取数据。如果没有记录器，Home Assistant 仍然会显示您家中的当前状态，但不会为这些功能保留历史记录。

数据流如下所示：

1. 家中的某些东西发生变化，例如设备被打开或传感器报告新值。
2. Home Assistant 将其注册为状态变化或事件。
3. 记录器将该变化写入数据库。
4. 历史、活动、仪表盘图表和统计等功能从该数据库中读取数据，向您展示随时间发生的变化。

下图展示了数据如何从家中的变化出发，经过记录器，进入数据库，再输出到向您展示随时间变化情况的功能。

<p class='img'><img class='invertDark' src='/home-assistant/images/integrations/recorder/recorder-overview.png' alt="Diagram showing how the Recorder integration writes state changes and events to a database that history, activity, dashboard graphs, and statistics read from.">
Recorder 集成如何将状态变化和事件写入数据库，供其他功能读取。
</p>

## 支持的数据库

**Recorder** 集成默认作为 [**History**](/home-assistant/integrations/history/) 集成的依赖项启用。

{% important %}
此集成会不断保存数据。如果您使用默认配置，数据将保存在安装 Home Assistant 的存储介质上。对于使用 SD 卡的 Raspberry Pi，这可能会影响系统的响应速度和存储介质（SD 卡）的使用寿命。因此建议将 [commit_interval](/home-assistant/integrations/recorder#commit_interval) 设置为更高的值，例如 30 秒，限制存储的数据量（例如通过排除设备），或将数据存储在其他位置（例如另一台系统）。
{% endimportant %}

Home Assistant 使用 [SQLAlchemy](https://www.sqlalchemy.org/)，它是一个对象关系映射器（ORM）。这使得可以使用多种数据库解决方案。

支持的数据库解决方案有：

- [MariaDB](https://mariadb.org/) ≥ 10.3
- [MySQL](https://www.mysql.com/) ≥ 8.0
- [PostgreSQL](https://www.postgresql.org/) ≥ 12
- [SQLite](https://www.sqlite.org/) ≥ 3.40.1

尽管 SQLAlchemy 还支持 Home Assistant 所支持之外的其他数据库解决方案，但它在不同数据库上的表现会有所不同，记录器所依赖的功能在不同数据库中可能表现不同，甚至完全无法工作。

默认且推荐的数据库引擎是 [SQLite](https://www.sqlite.org/)，它不需要任何配置。数据库存储在您的 Home Assistant 配置目录（'/config/'）中，名为 `home-assistant_v2.db`。

{% caution %}
更改记录器使用的数据库可能会导致丢失现有的历史记录。不支持数据迁移。
{% endcaution %}

## 磁盘空间要求

最低要求是，任何时候至少要有与数据库大小相等的可用临时空间。表重建、修复或重新打包可能随时发生，这可能会在操作期间在磁盘上产生一份数据副本。在版本升级期间，满足最低要求至关重要，因为架构（schema）可能会发生变化，此操作几乎总是需要对数据库的一部分进行临时复制。

例如，如果您的数据库在磁盘上占用 1.5&nbsp;GiB，则必须始终至少有 1.5&nbsp;GiB 的可用空间。

## 自定义记录器配置

要更改安装中 `recorder` 集成的默认设置，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
recorder:
```

{% configuration %}
recorder:
  description: 启用 recorder 集成。只允许配置一次。
  required: true
  type: map
  keys:
    db_url:
      description: 指向您数据库的 URL。示例可在[此处](#custom-database-engines)找到。
      required: false
      type: string
    db_max_retries:
      description: 记录器重试连接数据库的最大次数。
      required: false
      default: 10
      type: integer
    db_retry_wait:
      description: 记录器在尝试连接数据库时的休眠时间（秒）。
      required: false
      default: 3
      type: integer 
    auto_purge:
      description: 每天晚上当地时间 04:12 自动清理数据库。清理可防止数据库无限增长，无限增长会占用磁盘空间并可能导致 Home Assistant 变慢。如果禁用 `auto_purge`，建议创建一个自动化来定期调用 [`recorder.purge`](#action-purge)。
      required: false
      default: true
      type: boolean
    auto_repack:
      description: 在每月的第二个星期日，自动清理之后自动重新打包数据库。如果不重新打包，即使清理后数据库大小也可能不会减小，这会占用磁盘空间并可能导致 Home Assistant 变慢。如果禁用 `auto_repack`，建议创建一个自动化来定期调用 [`recorder.purge`](#action-purge)。如果 `auto_purge` 被禁用，此标志无效。
      required: false
      default: true
      type: boolean
    purge_keep_days:
      description: 指定清理后在记录器数据库中保留的历史天数。
      required: false
      default: 10
      type: integer
    commit_interval:
      description: 事件和状态变化提交到数据库的频率（秒）。默认值 `5` 允许事件几乎立即提交，同时在事件风暴发生时不会频繁写入磁盘。增大此值将减少磁盘 I/O，并可能延长磁盘（SD 卡）的使用寿命，代价是数据库会有延迟（活动和历史不会延迟，因为变化会立即流式传输给它们）。如果设置为 `0`（零），则在事件处理完成后尽快提交。
      required: false
      default: 5
      type: integer
    exclude:
      description: 配置哪些集成应从记录中排除。（[配置过滤器](#configure-filter)）
      required: false
      type: map
      keys:
        domains:
          description: 要从记录中排除的域（domain）列表。
          required: false
          type: list
        entity_globs:
          description: 从记录中排除所有匹配所列模式的实体（例如 `sensor.weather_*`）。
          required: false
          type: list
        entities:
          description: 要从记录中排除的实体 ID 列表。
          required: false
          type: list
        event_types:
          description: 要从记录中排除的事件类型列表。
          required: false
          type: list
    include:
      description: 配置哪些集成应包含在记录中。如果设置，所有其他实体将不会被记录。（[配置过滤器](#configure-filter)）
      required: false
      type: map
      keys:
        domains:
          description: 要包含在记录中的域列表。
          required: false
          type: list
        entity_globs:
          description: 包含所有匹配所列模式的实体（例如 `sensor.weather_*`）。
          required: false
          type: list
        entities:
          description: 要包含在记录中的实体 ID 列表。
          required: false
          type: list
{% endconfiguration %}

### 配置过滤器

默认情况下，不会排除任何实体。要限制哪些实体暴露给 `recorder`，可以使用 `include` 和 `exclude` 参数。

```yaml
# Example filter to include specified domains and exclude specified entities
recorder:
  include:
    domains:
      - alarm_control_panel
      - light
    entity_globs:
      - binary_sensor.*_occupancy
  exclude:
    entities:
      - light.kitchen_light
```

{% include common-tasks/filters.md %}

如果您只想在 **Activity** 面板中隐藏事件，请查看 [Activity 集成](/home-assistant/integrations/logbook/)。但如果您对某些事件有隐私方面的顾虑，或者既不希望它们出现在历史中也不希望出现在活动中，则应使用 `recorder` 集成的 `exclude`/`include` 选项。这样它们甚至不会进入您的数据库，您可以通过排除某些经常记录的事件（如 `sensor.last_boot`）来减少存储并保持数据库较小。

#### 常见过滤示例

当您对记录的信息基本满意，只是想移除某些实体或域时，定义要 `exclude`（即黑名单）的域和实体非常方便。

```yaml
# Example configuration.yaml entry with exclude
recorder:
  purge_keep_days: 5
  db_url: sqlite:////home/user/.homeassistant/test
  exclude:
    domains:
      - automation
      - update
    entity_globs:
      - sensor.sun*
      - weather.*
    entities:
      - sensor.date
      - sensor.last_boot # Comes from 'systemmonitor' sensor platform
      - sun.sun # Don't record sun data
    event_types:
      - my_custom_event
```

当您的系统中有大量实体，而 `exclude` 列表可能变得非常大时，使用 `include` 配置（即白名单）定义要记录的域和实体会更方便，因此最好只定义要记录的实体或域。

```yaml
# Example configuration.yaml entry with include
recorder:
  include:
    domains:
      - sensor
      - switch
      - media_player
```

您还可以使用 `include` 列表定义要记录的域/实体，并在 `exclude` 列表中排除其中的一部分。例如，如果您包含 `sensor` 域，但想排除某些特定的传感器，这就很有意义。与其将每个传感器实体都添加到 `include` 的 `entities` 列表中，不如只包含 `sensor` 域，并排除您不感兴趣的传感器实体。

```yaml
# Example configuration.yaml entry with include and exclude
recorder:
  include:
    domains:
      - sensor
      - switch
      - media_player
  exclude:
    entities:
      - sensor.last_boot
      - sensor.date
    entity_globs:
      - sensor.weather_*
```

{% include integrations/actions.md %}

## 处理磁盘损坏和硬件故障

使用 SQLite 时，如果系统遇到无法恢复的磁盘损坏，它会将数据库移到一旁并创建一个新数据库，以保持系统在线。在这种情况下，至少需要数据库大小 2.5 倍的可用磁盘空间。启动新数据库是系统的最后恢复手段，通常由闪存故障、电源不足、非正常关机或其他硬件故障引起。

在这种情况下，可以按照 [SQLite 恢复指南](https://www.sqlite.org/recovery.html)尝试恢复旧数据库。

## 自定义数据库引擎

{% warning %}
SQLite 是经过最多测试的数据库，较新版本的 Home Assistant 已针对 SQLite 进行了高度优化。

选择其他选项时，您应当能够胜任数据库管理员的角色，包括备份外部数据库。
{% endwarning %}

以下是可与 [`db_url`](#db_url) 配置选项一起使用的示例。

{% configuration_basic %}

SQLite:
  description: >
    `sqlite:////PATH/TO/DB_NAME`
MariaDB (omit pymysql):
  description: >
    `mysql://user:password@SERVER_IP/DB_NAME?charset=utf8mb4`
MariaDB (omit pymysql, using TLS encryption):
  description: >
    `mysql://user:password@SERVER_IP/DB_NAME?charset=utf8mb4&ssl_mode=REQUIRED`
MariaDB (omit pymysql, Socket):
  description: >
    `mysql://user:password@SERVER_IP/DB_NAME?unix_socket=/var/run/mysqld/mysqld.sock&charset=utf8mb4`
MySQL:
  description: >
    `mysql://user:password@SERVER_IP/DB_NAME?charset=utf8mb4`
MySQL (using TLS encryption):
  description: >
    `mysql://user:password@SERVER_IP/DB_NAME?charset=utf8mb4&ssl_mode=REQUIRED`
MySQL (Socket):
  description: >
    `mysql://user:password@localhost/DB_NAME?unix_socket=/var/run/mysqld/mysqld.sock&charset=utf8mb4`
MariaDB:
  description: >
    `mysql+pymysql://user:password@SERVER_IP/DB_NAME?charset=utf8mb4`
MariaDB (Socket):
  description: >
    `mysql+pymysql://user:password@localhost/DB_NAME?unix_socket=/var/run/mysqld/mysqld.sock&charset=utf8mb4`
PostgreSQL:
  description: >
    `postgresql://user:password@SERVER_IP/DB_NAME`
PostgreSQL (Socket):
  description: >
    `postgresql://@/DB_NAME`
PostgreSQL (Custom socket dir):
  description: >
    `postgresql://@/DB_NAME?host=/path/to/dir`
{% endconfiguration_basic %}

{% note %}
某些 MariaDB/MySQL 安装可能需要在 SERVER_IP 中添加 ALTERNATE_PORT（第三方托管服务提供商或并行安装），例如 `mysql://user:password@SERVER_IP:ALTERNATE_PORT/DB_NAME?charset=utf8mb4`。
{% endnote %}

{% note %}
使用 MariaDB 或 MySQL 服务器时，在 URL 中添加 `+pymysql` 将使用纯 Python 的 MySQL 库，它较慢，但在 C MySQL 库不可用时可能是必需的。

使用官方 Docker 镜像时，C MySQL 库始终可用。`pymysql` 最常用于未安装 C MySQL 库的 `venv` 环境。
{% endnote %}

{% tip %}
如果数据库与 `recorder` 实例位于同一主机（即 `localhost`），Unix Socket 连接总是比 TCP 具有性能优势。
{% endtip %}

{% note %}
如果您想为 PostgreSQL 使用 Unix Socket，需要修改 `pg_hba.conf`。参见 [PostgreSQL](#postgresql)
{% endnote %}

### 数据库启动

如果您在与 Home Assistant 相同的服务器上运行数据库服务器实例，则必须确保该操作在 Home Assistant 之前启动。对于运行 Systemd 的 Linux 实例（Raspberry Pi、Debian、Ubuntu 等），您应该编辑服务文件。
为方便起见，添加了 db_max_retry 和 db_retry_wait 变量，以确保记录器重试连接数据库的次数足够多，让您的数据库能够启动。

```bash
sudo nano /etc/systemd/system/home-assistant@homeassistant.service
```

并为数据库添加操作，例如 PostgreSQL：

```txt
[Unit]
Description=Home Assistant
After=network.target postgresql.service
```

保存文件后重新加载 `systemctl`：

```bash
sudo systemctl daemon-reload
```

## 安装说明

并非所有所选数据库引擎的 Python 绑定都可以直接安装。本节包含一些额外的细节，应能帮助您使其正常工作。

### MariaDB 和 MySQL

{% warning %}
10.5.17、10.6.9、10.7.5 和 10.8.4 之前的 MariaDB 版本存在性能退化问题，可能导致系统在查询历史数据或清理数据库时过载。
{% endwarning %}

确保数据库服务器的默认字符集设置为 `utf8mb4`（参见 [MariaDB 文档](https://mariadb.com/kb/en/setting-character-sets-and-collations/#example-changing-the-default-character-set-to-utf-8)）。
如果您在虚拟环境中，在安装下文所述的 `mysqlclient` Python 包之前，别忘了先激活虚拟环境。

```bash
pi@homeassistant:~ $ sudo -u homeassistant -H -s
homeassistant@homeassistant:~$ source /srv/homeassistant/bin/activate
(homeassistant) homeassistant@homeassistant:~$ pip3 install mysqlclient
```

对于 MariaDB，您可能需要安装一些依赖项。如果您使用的是 MariaDB 10.3，还必须安装 `libmariadb-dev-compat` 包。请根据您的 MariaDB 版本安装正确的软件包。

在 Python 方面，我们使用 `mysqlclient`：

```bash
sudo apt-get install libmariadbclient-dev libssl-dev
pip3 install mysqlclient
```

对于 MySQL，您可能需要安装一些依赖项。您可以在 `pymysql` 和 `mysqlclient` 之间进行选择：

```bash
sudo apt-get install default-libmysqlclient-dev libssl-dev
pip3 install mysqlclient
```

安装依赖项后，需要手动创建数据库。启动期间，Home Assistant 会查找 `db_url` 中指定的数据库。如果数据库不存在，它不会自动为您创建。

数据库引擎必须是 `InnoDB`，因为不支持 `MyIASM`。

```bash
SET GLOBAL default_storage_engine = 'InnoDB';
CREATE DATABASE DB_NAME CHARACTER SET utf8mb4 COLLATE utf8mb4_bin;
```
其中 `DB_NAME` 是您的数据库名称

一旦 Home Assistant 找到数据库，并具有适当的权限，所有必需的表将自动创建，数据也会相应填充。

### PostgreSQL

使用 `utf8` 编码创建 PostgreSQL 数据库。PostgreSQL 的默认编码是 `SQL_ASCII`。从 `postgres` 用户账户执行；
```bash
createdb -E utf8 DB_NAME
```
其中 `DB_NAME` 是您的数据库名称

如果使用的数据库不是 `utf8`，在 `db_url` 中添加 `?client_encoding=utf8` 可能会解决问题。

对于 PostgreSQL，您可能需要安装一些依赖项：

```bash
sudo apt-get install postgresql-server-dev-X.Y
pip3 install psycopg2
```

要使用 Unix Socket，首先从 `postgres` 用户账户创建您的用户；
```bash
createuser USER_NAME
```
其中 `USER_NAME` 是运行 Home Assistant 实例的用户名（参见[保护您的安装](/home-assistant/docs/configuration/securing/)）。

然后将以下行添加到您的 [`pg_hba.conf`](https://www.postgresql.org/docs/current/static/auth-pg-hba-conf.html)：

`local  DB_NAME USER_NAME peer`

其中 `DB_NAME` 是您的数据库名称，`USER_NAME` 是运行 Home Assistant 实例的用户名（参见[保护您的安装](/home-assistant/docs/configuration/securing/)）。

之后重新加载 PostgreSQL 配置：
```bash
$ sudo -i -u postgres psql -c "SELECT pg_reload_conf();"
 pg_reload_conf
----------------
 t
(1 row)
```
重启服务也可以。
