using Microsoft.AspNetCore.Mvc;
using P2ext.Models;

namespace P2ext.Controllers
{
    public class Login : Controller
    {
        private readonly P1extContext _context;
        public IActionResult LoginUser()
        {
            return View();
        }

        [HttpPost]
        public IActionResult Loginuser(string email, string password)
        {
            var user = _context.Users.FirstOrDefault
                (u => u.Email == email && u.Password == password);

            if(user != null)
            {
                HttpContext.Session.SetString("user", user.Email);
                return RedirectToAction("Index", "Home");
            }

            ViewBag.message = "Invalide Login";
            return View();
        }
    }
}
