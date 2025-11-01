const { exec } = require("child_process")
const path = require("path")

const commands = ["npx prisma generate", "npx prisma migrate deploy"]

let index = 0

const runNext = () => {
  if (index >= commands.length) {
    console.log("[v0] Database setup complete!")
    process.exit(0)
  }

  const cmd = commands[index]
  console.log(`[v0] Running: ${cmd}`)

  exec(cmd, { cwd: path.resolve(__dirname, "..") }, (error, stdout, stderr) => {
    if (error) {
      console.error(`[v0] Error: ${error.message}`)
      process.exit(1)
    }
    console.log(stdout)
    index++
    runNext()
  })
}

runNext()
