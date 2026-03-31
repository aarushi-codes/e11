const UTORID = "alrejaaa";

export async function GET() {
  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>CSC309 E11</title>
  </head>
  <body>
    <div id="auto-tester">
      Hi. I am ${UTORID}, and I have learned how to develop a full-stack web app
      and deploy it!
    </div>
  </body>
</html>`;

  return new Response(html, {
    headers: {
      "content-type": "text/html; charset=utf-8",
    },
  });
}
