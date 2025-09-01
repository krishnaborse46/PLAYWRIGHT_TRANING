/**
 *
 * Access modiffires : public private protected
 * need declare in advance
 * public acccess any where
 * private : access on;y inside calls not outside
 * protected: sami private mem can acess isndide same class and subclass child class
 * readonly prop : constat
 *
 * getter and setters
 * instace and class variable using object name.classs instance public static using classname.var name can be acess outside cclass
 */
var vehicle = /** @class */ (function () {
    function vehicle(brand, height, width) {
        this.brand = brand;
        this.height = height;
        this.width = width;
    }
    return vehicle;
}());
var m1 = new vehicle('Mar', 111, 222);
console.log(m1);
