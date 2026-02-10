import jsonwebtoken from "jsonwebtoken";

export const createAndSaveToken = (id, isSeller, res) => {
  const token = jsonwebtoken.sign(
    { id, isSeller },
    process.env.API_SECRET_KEY,
    {
      expiresIn: process.env.API_EXP,
    }
  );

  res.status(200).cookie("JWT", token, {
    secure: false,
    httpOnly: true,
    expires: new Date(Date.now() + 14 * 24 * 3600 * 1000),
    sameSite: "lax", // frontend ve backend farkli domainlerde olsa bile cookie yi gonder demektir
  });

  return token; // mobil cihazlarda giris yapilabilmesi icin sadece cookie olarak giris yapmak yetmez, json data icerisinde de gondermek gerekir
};

export const verifyJWT = (token) => {
  return jsonwebtoken.verify(token, process.env.API_SECRET_KEY);
};
